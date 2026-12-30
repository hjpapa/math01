/**
 * Shared look for every built-in material: sky light from one set of spherical harmonics,
 * three shadow cascades, the shadow of the mountains, aerial haze, rain and snow.
 */
import { DataTexture, RedFormat, Texture, Vector3, Vector4, type Material } from 'three';

const blank = (value: number) => {
  const t = new DataTexture(new Uint8Array([value]), 1, 1, RedFormat);
  t.needsUpdate = true;
  return t;
};

/** Uniform objects are shared by reference: set `.value` once per frame. */
export const shared = {
  uTime: { value: 0 },
  uSun: { value: new Vector3(0, 1, 0) },
  uSunAngle: { value: 0 },
  uSkyTable: { value: null as Texture | null },
  uHorizon: { value: null as Texture | null },
  uSH: { value: Array.from({ length: 9 }, () => new Vector3()) },
  /** Haze: extinction per metre, ground mist density, mist base height, mist thickness. */
  uHaze: { value: new Vector4(4e-5, 0, 60, 20) },
  uMist: { value: new Vector3(1, 1, 1) },
  /** Relative extinction of red, green and blue. */
  uAir: { value: new Vector3(0.62, 1, 1.9) },
  uShade: { value: blank(255) as Texture },
  uShadeBox: { value: new Vector4(0, 0, 0, 0) },
  /** Wetness, snow cover, wind strength, distance where plants stop being meshes. */
  uWeather: { value: new Vector4(0, 0, 1, 60) },
  /** 1 while the camera is inside a tunnel. */
  uInside: { value: 0 },
  /** Lamps, shop fronts and tunnels around the car: map, corner, scale and base height. */
  uLocal: { value: blank(0) as Texture },
  uLocalBox: { value: new Vector4(0, 0, 0, 0) },
  /** Radiance of street lamps and of tunnel lamps. */
  uLamp: { value: new Vector3() },
  uTunnel: { value: new Vector3(0.9, 0.82, 0.68) },
  /** Headlights: position, direction, colour times power. */
  uBeamAt: { value: new Vector3() },
  uBeamTo: { value: new Vector3(0, 0, -1) },
  uBeam: { value: new Vector3() },
  /** Distance at which shadow maps give way to plain sunlight. */
  uShadowFar: { value: 220 },
  /** Nearest lamps and oncoming headlights, mirrored by wet roads: position and power. */
  uSparks: { value: Array.from({ length: 8 }, () => new Vector4()) },
};

export const FRAGMENT_LIB = /* glsl */ `
  varying vec3 vWorld;
  uniform float uTime;
  uniform vec3 uSun;
  uniform float uSunAngle;
  uniform sampler2D uHorizon;
  uniform vec3 uSH[9];
  uniform vec4 uHaze;
  uniform vec3 uMist;
  uniform vec3 uAir;
  uniform sampler2D uShade;
  uniform vec4 uShadeBox;
  uniform vec4 uWeather;
  uniform float uInside;
  uniform sampler2D uLocal;
  uniform vec4 uLocalBox;
  uniform vec3 uLamp;
  uniform vec3 uTunnel;
  uniform vec3 uBeamAt;
  uniform vec3 uBeamTo;
  uniform vec3 uBeam;
  uniform vec4 uSparks[8];
  uniform float uShadowFar;

  /** Street lamp light, shop light, tunnel cover around a point. */
  vec3 localLight(vec3 p){
    if (uLocalBox.z==0.) return vec3(0.);
    vec2 uv = (p.xz-uLocalBox.xy)*uLocalBox.z;
    vec2 e = abs(uv-.5);
    float fade = 1.-smoothstep(.44,.5,max(e.x,e.y));
    if (fade<=0.) return vec3(0.);
    vec4 m = texture2D(uLocal,uv);
    float above = p.y-(uLocalBox.w+m.a*127.5);
    #ifdef OUTDOORS
    m.b = 0.;
    #endif
    return vec3(m.r*m.r*2.*smoothstep(11.,4.,above),m.g*m.g*2.5*smoothstep(9.,2.,above),m.b*step(abs(above-3.),5.4))*fade;
  }
  /** Low beam: wide and even near the car, a bright core ahead, cut off above the horizon. */
  vec3 headlight(vec3 p){
    vec3 d = p-uBeamAt;
    float z = dot(d,uBeamTo);
    if (z<.4 || uBeam.x<=0.) return vec3(0.);
    vec3 side = normalize(cross(uBeamTo,vec3(0.,1.,0.)));
    vec2 q = vec2(dot(d,side),dot(d,cross(side,uBeamTo)))/z;
    float cut = smoothstep(.022,-.012,q.y-.035*smoothstep(-.02,.12,q.x));
    float wide = exp(-q.x*q.x*2.6)*smoothstep(-1.1,-.12,q.y);
    float core = exp(-q.x*q.x*42.-(q.y+.035)*(q.y+.035)*320.)*3.4;
    return uBeam*((wide+core)*cut+.012*exp(-dot(q,q)*3.))*600./(30.+z*z*.55)/20.;
  }

  vec3 skyIrradiance(vec3 n){
    vec3 e = .886227*uSH[0] + 1.023327*(uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x)
      + .858086*(uSH[4]*n.x*n.y+uSH[5]*n.y*n.z+uSH[7]*n.x*n.z)
      + .247708*uSH[6]*(3.*n.z*n.z-1.) + .429043*uSH[8]*(n.x*n.x-n.y*n.y);
    return max(e,vec3(0.));
  }
  // Mountains, valleys and passing clouds beyond the reach of the shadow maps.
  float landShade(vec3 p){
    vec2 uv = (p.xz-uShadeBox.xy)*uShadeBox.zw;
    if (uShadeBox.z==0. || uv.x<0. || uv.y<0. || uv.x>1. || uv.y>1.) return 1.;
    return texture2D(uShade,uv).r;
  }
  vec3 hazeColor(vec3 ray){
    vec3 c = texture2D(uHorizon,vec2(atan(ray.z,ray.x)*.15915494+.5/256.,.5)).rgb;
    float g = max(dot(ray,uSun),0.);
    return c*(1.+.35*pow(g,24.));
  }
  vec3 aerial(vec3 color, vec3 p){
    vec3 d = p-cameraPosition;
    float dist = length(d);
    vec3 ray = d/max(dist,.001);
    vec3 through = exp(-dist*uHaze.x*uAir);
    color = color*through + hazeColor(ray)*(1.-through);
    if (uHaze.y>0.){
      // Exponential ground mist, integrated along the ray.
      float a = exp(-max(cameraPosition.y-uHaze.z,0.)/uHaze.w), k = d.y/uHaze.w;
      float amount = uHaze.y*a*dist*(abs(k)>.001 ? (1.-exp(-clamp(k,-30.,30.)))/k : 1.);
      color = mix(uMist*(1.+.5*pow(max(dot(ray,uSun),0.),8.)),color,exp(-min(amount,40.)));
    }
    return color;
  }
  float gradientNoise(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
`;

const CASCADES = /* glsl */ `
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  float tapShadow(sampler2D map, vec2 size, float radius, vec3 c, mat2 turn){
    vec2 t = radius/size;
    float s = texture2DCompare(map,c.xy,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(.35,.0)*t,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(-.39,.36)*t,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(.05,-.61)*t,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(.43,.56)*t,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(-.78,-.14)*t,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(.72,-.45)*t,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(-.24,.89)*t,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(-.46,-.85)*t,c.z);
    return s/9.;
  }
  bool within(vec3 c, float m){ return c.x>m && c.y>m && c.x<1.-m && c.y<1.-m && c.z<1.; }
  float cascades(){
    float a = gradientNoise(gl_FragCoord.xy)*6.2831853;
    mat2 turn = mat2(cos(a),sin(a),-sin(a),cos(a));
    vec3 c = vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;
    c.z += directionalLightShadows[0].shadowBias;
    vec2 e = abs(c.xy-.5)*2.;
    #if NUM_DIR_LIGHT_SHADOWS == 1
    if (within(c,.004)) return mix(tapShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowRadius,c,turn),1.,smoothstep(.7,1.,max(e.x,e.y)));
    #else
    if (within(c,.004)) return tapShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowRadius,c,turn);
    c = vDirectionalShadowCoord[1].xyz/vDirectionalShadowCoord[1].w;
    c.z += directionalLightShadows[1].shadowBias;
    e = abs(c.xy-.5)*2.;
    #if NUM_DIR_LIGHT_SHADOWS == 2
    if (within(c,.004)) return mix(tapShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,directionalLightShadows[1].shadowRadius,c,turn),1.,smoothstep(.6,1.,max(e.x,e.y)));
    #else
    if (within(c,.004)) return tapShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,directionalLightShadows[1].shadowRadius,c,turn);
    c = vDirectionalShadowCoord[2].xyz/vDirectionalShadowCoord[2].w;
    c.z += directionalLightShadows[2].shadowBias;
    e = abs(c.xy-.5)*2.;
    if (within(c,.004)) return mix(tapShadow(directionalShadowMap[2],directionalLightShadows[2].shadowMapSize,directionalLightShadows[2].shadowRadius,c,turn),1.,smoothstep(.6,1.,max(e.x,e.y)));
    #endif
    #endif
    return 1.;
  }
  #endif
`;

const LIGHTS = /* glsl */ `
  vec3 geometryPosition = - vViewPosition;
  vec3 geometryNormal = normal;
  vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
  vec3 geometryClearcoatNormal = vec3( 0.0 );
  #ifdef USE_CLEARCOAT
    geometryClearcoatNormal = clearcoatNormal;
  #endif
  vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
  IncidentLight directLight;
  float sunlit = 1.;
  vec3 local = localLight( vWorld );
  skyOpen *= 1.-local.z*.96;
  #if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
  {
    getDirectionalLightInfo( directionalLights[0], directLight );
    sunlit = landShade( vWorld )*(1.-step(.5,local.z));
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
      // Seen from high above, shadows end softly instead of at the edge of the map.
      float away = smoothstep( .55, 1., length( vWorld - cameraPosition ) / uShadowFar );
      if ( receiveShadow && sunlit > .004 && away < 1. ) sunlit *= mix( cascades(), 1., away );
    #endif
    directLight.color *= sunlit;
    #ifdef LEAF
      // Light shining through thin leaves.
      float back = clamp( dot( -geometryNormal, directLight.direction ) * .75 + .25, 0., 1. );
      reflectedLight.directDiffuse += directLight.color * back * diffuseColor.rgb * vec3( .34, .40, .12 ) * LEAF * RECIPROCAL_PI;
    #endif
    RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  }
  #endif
  #if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
  {
    SpotLight spotLight;
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
      spotLight = spotLights[ i ];
      getSpotLightInfo( spotLight, geometryPosition, directLight );
      if ( directLight.visible ) RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
    }
    #pragma unroll_loop_end
  }
  #endif
  #if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
  {
    PointLight pointLight;
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
      pointLight = pointLights[ i ];
      getPointLightInfo( pointLight, geometryPosition, directLight );
      RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
    }
    #pragma unroll_loop_end
  }
  #endif
  #if defined( RE_IndirectDiffuse )
    vec3 iblIrradiance = vec3( 0.0 );
    vec3 irradiance = ambientLightColor + skyIrradiance( worldNormal ) * skyOpen;
    irradiance += uLamp * ( local.x*vec3(1.,.86,.66) + local.y*vec3(.9,.88,.86) ) * ( .28 + .72*max( worldNormal.y, 0. ) );
    irradiance += uTunnel * local.z * ( .55 + .45*worldNormal.y*worldNormal.y );
  #endif
  #if defined( RE_Direct )
    vec3 beam = headlight( vWorld );
    if ( beam.x > 1e-5 ) {
      directLight.direction = normalize( ( viewMatrix * vec4( uBeamAt - vWorld, 0. ) ).xyz );
      directLight.color = beam;
      directLight.visible = true;
      RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
      #ifdef REFLECTIVE
        reflectedLight.directDiffuse += beam * diffuseColor.rgb * float( REFLECTIVE );
      #endif
    }
    #ifdef STANDARD
    if ( uWeather.x > 0. && uLamp.x > 0. )
      for ( int i = 0; i < 8; i ++ ) {
        vec4 spark = uSparks[ i ];
        if ( spark.w <= 0. ) continue;
        vec3 to = spark.xyz - vWorld;
        float far2 = dot( to, to );
        directLight.direction = normalize( ( viewMatrix * vec4( to, 0. ) ).xyz );
        float facing = saturate( dot( geometryNormal, directLight.direction ) );
        reflectedLight.directSpecular += facing * spark.w * vec3(1.,.86,.66) / ( 1. + far2*.03 ) * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
      }
    #endif
  #endif
  #if defined( RE_IndirectSpecular )
    vec3 radiance = vec3( 0.0 );
    vec3 clearcoatRadiance = vec3( 0.0 );
  #endif
`;

// Diffuse sky light already came from the harmonics; the environment map only reflects.
const REFLECTIONS = /* glsl */ `
  #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
    radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness ) * skyOpen;
    #ifdef USE_CLEARCOAT
      clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness ) * skyOpen;
    #endif
  #endif
`;

export interface Look {
  /** Strength of light shining through leaves. */
  leaf?: number;
  /** How far rain soaks in and darkens the surface; 0 keeps it dry. */
  porous?: number;
  /** Keep snow and rain off (interiors, glass, vehicles). */
  sheltered?: boolean;
  /** Never inside a tunnel: hillsides, trees and houses above it stay in daylight. */
  outdoors?: boolean;
  /** Extra light thrown back at the headlights by signs and road paint. */
  reflective?: number;
  /** Extra GLSL replacing chunk markers. */
  vertex?: (source: string) => string;
  fragment?: (source: string) => string;
  uniforms?: Record<string, { value: unknown }>;
  /** Distinguishes programs whose extra GLSL differs. */
  id?: string;
}

const WORLD_POSITION = /* glsl */ `
  vec4 worldAt = vec4( transformed, 1.0 );
  #ifdef USE_BATCHING
    worldAt = batchingMatrix * worldAt;
  #endif
  #ifdef USE_INSTANCING
    worldAt = instanceMatrix * worldAt;
  #endif
  vWorld = ( modelMatrix * worldAt ).xyz;
`;

/** Apply the shared lighting to a built-in material. Call once, before first use. */
export function shade<T extends Material>(material: T, look: Look = {}): T {
  const { leaf = 0, porous = 0.6, sheltered = false, reflective = 0, outdoors = false } = look;
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared, look.uniforms);
    let vertex = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vWorld;')
        .replace('#include <fog_vertex>', WORLD_POSITION),
      fragment = shader.fragmentShader
        .replace('#include <common>', '#include <common>\n' + FRAGMENT_LIB)
        .replace('#include <shadowmap_pars_fragment>', '#include <shadowmap_pars_fragment>\n' + CASCADES)
        .replace('#include <lights_fragment_begin>', LIGHTS)
        .replace('#include <lights_fragment_maps>', REFLECTIONS)
        .replace('#include <fog_fragment>', 'gl_FragColor.rgb = aerial( gl_FragColor.rgb, vWorld );')
        .replace('void main() {', 'float skyOpen = 1.;\nfloat snowCover = 1.;\nvoid main() {');
    if (leaf) fragment = `#define LEAF ${leaf.toFixed(3)}\n` + fragment;
    if (outdoors) fragment = '#define OUTDOORS\n' + fragment;
    if (reflective) fragment = `#define REFLECTIVE ${reflective.toFixed(3)}\n` + fragment;
    if (!sheltered)
      fragment = fragment.replace(
        '#include <lights_physical_fragment>',
        /* glsl */ `
        {
          float up = inverseTransformDirection( normal, viewMatrix ).y;
          float open = 1.-localLight( vWorld ).z;
          float wet = uWeather.x*open*smoothstep(.1,.8,up);
          diffuseColor.rgb *= 1.-wet*${porous.toFixed(2)}*.55;
          roughnessFactor = mix(roughnessFactor,min(roughnessFactor,.32),wet*.8);
          float snow = uWeather.y*open*smoothstep(.45,.8,up)*snowCover;
          diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.66,.71,.78),snow);
          metalnessFactor *= 1.-snow;
          roughnessFactor = mix(roughnessFactor,.75,snow);
        }
        #include <lights_physical_fragment>`,
      );
    if (look.vertex) vertex = look.vertex(vertex);
    if (look.fragment) fragment = look.fragment(fragment);
    shader.vertexShader = vertex;
    shader.fragmentShader = fragment;
  };
  material.customProgramCacheKey = () => [look.id ?? '', leaf, porous, sheltered, reflective, outdoors].join('|');
  return material;
}

