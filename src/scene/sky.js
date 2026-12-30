import {
  BackSide,
  BufferGeometry,
  CanvasTexture,
  Color,
  DataTexture,
  DoubleSide,
  EquirectangularReflectionMapping,
  Float32BufferAttribute,
  FogExp2,
  Group,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  InstancedMesh,
  LinearFilter,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  RedFormat,
  RepeatWrapping,
  SRGBColorSpace,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
} from 'three';

export function createPrecipitation(i) {
  const t = new Float32Array(18800);
  let n = 1028;
  for (let f = 0; f < t.length; f++) ((n = (1664525 * n + 1013904223) >>> 0), (t[f] = n / 4294967296));
  const r = new InstancedBufferGeometry();
  (r.setAttribute('position', new Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)),
    r.setIndex([0, 1, 2, 0, 2, 3]),
    r.setAttribute('seed', new InstancedBufferAttribute(t, 4)),
    (r.instanceCount = 4700));
  const a = {
      seconds: {
        value: 0,
      },
      snow: {
        value: false,
      },
      alpha: {
        value: 0,
      },
    },
    o = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: a,
      vertexShader: `
      attribute vec4 seed;
      uniform float seconds;
      uniform bool snow;
      uniform float alpha;
      varying float opacity;
      varying vec2 local;
      void main(){
        const vec3 size=vec3(38.,20.,38.);
        vec3 center=seed.xyz*size;
        float fall=seconds*(.78+seed.w*.4);
        if(snow){
          center += vec3(fall*.36+sin(fall*1.4+seed.x*55.)*.5,-fall*1.85,cos(fall+seed.y*67.)*.44);
        } else {
          center += vec3(fall*2.6,-fall*19.,-fall*.9);
        }
        vec3 relative=mod(center-cameraPosition+size*.5,size)-size*.5;
        vec3 p=mat3(viewMatrix)*relative;
        float dist=length(relative);
        opacity = alpha*smoothstep(.7,3.8,dist)*(1.-smoothstep(12.,19.,dist))*(.62+.38*seed.w);
        local=position.xy;
        if(snow){
          p.xy += local*(.014+.026*seed.w+dist*.00125);
        } else {
          p.xy += local*vec2(.006+dist*.00065,.13+seed.w*.115);
          p.x -= local.y*(.03*viewMatrix[0].x-.01*viewMatrix[2].x);
        }
        gl_Position=projectionMatrix*vec4(p,1.);
      }
    `,
      fragmentShader: `
      uniform bool snow;
      varying float opacity;
      varying vec2 local;
      void main(){
        if(snow) {
          gl_FragColor=vec4(.92,.96,1.,opacity*(1.-smoothstep(.14,1.,dot(local,local))));
        } else {
          gl_FragColor=vec4(.78,.87,1.,opacity*(1.-abs(local.x))*(.7-.3*local.y));
        }
      }
    `,
    }),
    s = new Mesh(r, o);
  return (
    (s.frustumCulled = false),
    (s.renderOrder = 20),
    (s.visible = false),
    i.add(s),
    (f, c, u, l) => {
      const h = c === 'snow';
      ((s.visible = u < 1 && (h || c === 'rain')),
        s.visible &&
          ((a.seconds.value = f),
          (a.snow.value = h),
          (a.alpha.value = (h ? 0.93 : 0.57) * (1 - u) * (l ? 0.75 : 1))));
    }
  );
}

export const SUNSET_DIR = new Vector3(-0.49, 0.173, -1).normalize();

export const TIME_LOOK = {
  morning: {
    direction: new Vector3(-0.32, 0.126, -1).normalize(),
    sun: 16768939,
    strength: 2.35,
    sky: 16774117,
    ground: 11259111,
    ambient: 1.66,
    env: 1,
    fog: 10402249,
    density: 0.0022,
    layers: [3691894, 6585757, 9412273, 14330530],
    glow: 16759956,
    haze: 16764605,
  },
  day: {
    direction: new Vector3(-0.54, 0.38, -1).normalize(),
    sun: 16775922,
    strength: 2.6,
    sky: 14939647,
    ground: 13226971,
    ambient: 1.72,
    env: 1.05,
    fog: 9943764,
    density: 0.00105,
    layers: [3101282, 4484743, 6723758, 9418954],
    glow: 9751789,
    haze: 11853549,
  },
  sunset: {
    direction: SUNSET_DIR,
    sun: 16764040,
    strength: 2.5,
    sky: 16772590,
    ground: 13218507,
    ambient: 1.5,
    env: 1,
    fog: 8480377,
    density: 0.00128,
    layers: [3553616, 6312555, 9660024, 12550012],
    glow: 16684638,
    haze: 14787474,
  },
  night: {
    direction: new Vector3(-0.38, 0.226, -1).normalize(),
    sun: 8891903,
    strength: 0.68,
    sky: 10667775,
    ground: 6911893,
    ambient: 0.63,
    env: 0.22,
    fog: 1781838,
    density: 0.00178,
    layers: [1054764, 1516866, 1913172, 3097707],
    glow: 4482963,
    haze: 3491175,
  },
};

export const WEATHER_LOOK = {
  clear: {
    direct: 1,
    sky: 1,
    env: 1,
    density: 0,
    haze: 0,
    tint: new Color(16777215),
  },
  fog: {
    direct: 0.43,
    sky: 1,
    env: 0.83,
    density: 0.009,
    haze: 0.86,
    tint: new Color(14148074),
  },
  rain: {
    direct: 0.26,
    sky: 0.81,
    env: 0.76,
    density: 0.0043,
    haze: 0.78,
    tint: new Color(8623530),
  },
  snow: {
    direct: 0.48,
    sky: 1.12,
    env: 0.9,
    density: 0.0062,
    haze: 0.81,
    tint: new Color(14280179),
  },
};

export function hazeColor(i, e, t) {
  const n = WEATHER_LOOK[t];
  return i.setHex(TIME_LOOK[e].fog).lerp(n.tint, n.haze * (e === 'night' ? 0.036 : 0.7));
}

export function applyLight(i, e, t, n, r, a, o) {
  const s = TIME_LOOK[n],
    f = WEATHER_LOOK[r];
  (e.position.copy(e.target.position).addScaledVector(s.direction, 72),
    (e.position.y += 11),
    e.color.setHex(s.sun),
    (e.intensity = s.strength * f.direct * (1 - a)),
    t.color.setHex(s.sky),
    t.groundColor.setHex(s.ground),
    (t.intensity = MathUtils.lerp(s.ambient * f.sky, 1.24 + 0.25 * o, a)),
    (i.environmentIntensity = MathUtils.lerp(s.env * f.env, 0.35 + 0.15 * o, a)),
    i.fog instanceof FogExp2 || (i.fog = new FogExp2(s.fog, s.density)),
    hazeColor(i.fog.color, n, r),
    (i.fog.density = MathUtils.lerp(f.density || s.density, s.density, a)));
}

export function grainTexture(i) {
  const e = Uint8Array.from(
      {
        length: 65536,
      },
      () => i() * 255,
    ),
    t = new DataTexture(e, 256, 256, RedFormat);
  return (
    (t.magFilter = t.minFilter = LinearFilter),
    (t.wrapS = t.wrapT = RepeatWrapping),
    (t.needsUpdate = true),
    t
  );
}

export const WORLD_VERT = `
  varying vec3 vWorld;
  void main() {
    vWorld = (modelMatrix * vec4(position, 1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
  }
`;

export const SKY_FRAG = `
  varying vec3 vWorld;
  uniform sampler2D grain;
  uniform vec3 sun;
  uniform float time;
  uniform int phase;
  uniform vec3 mist;
  uniform float veil;
  float n(vec2 p) {return texture2D(grain, p * .00390625).r;}
  float billow(vec2 p){
    return n(p)*.47 + n(p*2.17)*.23 + n(p*4.54)*.17 + n(p*9.25)*.08 + n(p*21.)*.05;
  }
  float stars(vec3 ray){
    // Stereographic projection keeps the constellation fixed when the car turns.
    vec2 cell=ray.xz/max(.1,1.+ray.y)*114.;
    vec2 idx=floor(cell);
    vec3 h=fract(idx.xyx*vec3(.1031,.1030,.0973));
    h+=dot(h,h.yzx+33.33);
    vec3 r=fract((h.xxy+h.yzz)*h.zyx);
    float d=length(fract(cell)-.2-.6*r.xy);
    return smoothstep(.78,.98,r.z)*(1.-smoothstep(.01,.12,d));
  }
  void main() {
    vec3 ray = normalize(vWorld-cameraPosition);
    float y=max(.0,ray.y);
    float dist=length(ray-sun);
    float light=exp(-dist*2.25);
    vec2 p=(ray.xz/(y+.055))*vec2(1.75,4.0);
    p.x+=time*(.011+veil*.035);
    p+=billow(p*.51)*1.65;
    float noise=billow(p);
    float clouds=smoothstep(.42-.12*veil,.72,noise)*smoothstep(.045,.24,y);
    vec3 sky;
    if (phase==0) {
      sky=mix(vec3(1.,.67,.47),vec3(.68,.47,.56),smoothstep(.03,.25,y));
      sky=mix(sky,vec3(.21,.31,.54),smoothstep(.12,.55,y));
      sky=mix(sky,vec3(.06,.15,.32),smoothstep(.4,1.,y));
      sky+=vec3(.42,.23,.04)*light;
      sky=mix(sky,mix(vec3(1.,.53,.39)+light*.33,vec3(.57,.47,.63),smoothstep(.17,.59,y)),clouds*.8);
      sky+=vec3(.18,.13,.07)*clouds*light;
      sky+=vec3(.6,.28,.07)*exp(-dist*10.);
      sky+=vec3(.6,.55,.36)*exp(-dist*29.);
      sky+=vec3(.65,.73,.59)*(1.-smoothstep(.022,.024,dist));
    } else if (phase==3) {
      sky=mix(vec3(.15,.25,.41),vec3(.036,.075,.184),smoothstep(.01,.32,y));
      sky=mix(sky,vec3(.006,.018,.068),smoothstep(.19,.9,y));
      sky+=vec3(.75,.82,1.)*stars(ray)*smoothstep(.06,.24,y);
      sky=mix(sky,vec3(.15,.19,.31),clouds*.64);
      sky+=vec3(.19,.3,.48)*(exp(-dist*12.)+.6*exp(-dist*45.));
      float moon=1.-smoothstep(.025,.027,dist);
      sky=mix(sky,vec3(.92,.96,1.)*(.82+.3*billow(ray.xy*133.)),moon);
    } else {
      bool dawn=phase==1;
      vec3 horizon=dawn?vec3(1.,.82,.72):vec3(.78,.9,.97);
      vec3 mid=dawn?vec3(.42,.68,.84):vec3(.25,.62,.91);
      sky=mix(horizon,mid,smoothstep(.025,.38,y));
      sky=mix(sky,vec3(.12,.34,.72),smoothstep(.25,.94,y));
      sky+=light*(dawn?vec3(.32,.14,.03):vec3(.12,.12,.11));
      vec3 cloud=dawn?mix(vec3(.99,.78,.74),vec3(.87,.93,.98),y):vec3(.97,.99,1.);
      sky=mix(sky,cloud,clouds*.88);
      sky+=vec3(.54,.48,.34)*exp(-dist*15.);
      sky+=vec3(.95,.94,.8)*(1.-smoothstep(.022,.024,dist));
    }
    // Pull the skyline and overcast cloud deck into the same atmospheric fog.
    float altitude=smoothstep(.01,.39,y);
    vec3 overcast=mist*(1.+altitude*((noise-.48)*.74-.21));
    sky=mix(sky,overcast,veil*(1.-.18*altitude));
    gl_FragColor=vec4(sky,1.);
  }
`;

export const WATER_FRAG = `
  varying vec3 vWorld;
  uniform sampler2D grain;
  uniform vec3 sun;
  uniform float time;
  uniform int phase;
  uniform vec3 mist;
  uniform float veil;
  uniform float density;
  void main(){
    vec3 d = vWorld-cameraPosition;
    vec3 ray=normalize(d);
    vec2 uv=vec2(dot(d.xz, vec2(sun.z,-sun.x)),dot(d.xz,sun.xz));
    vec2 p=(uv+vec2(cameraPosition.x*0.2,cameraPosition.z))*.003;
    float wave=texture2D(grain, p*vec2(.45,2.) + vec2(0.,.008*time)).r;
    wave+=texture2D(grain, p*vec2(1.,5.)-vec2(.003,.013)*time).r*.55;
    float h=max(dot(normalize(ray.xz),normalize(sun.xz)),0.);
    float depth=exp(-abs(ray.y)*7.);
    vec3 color=mix(vec3(.12,.20,.28),vec3(.60,.47,.54),depth);
    vec3 haze=vec3(.86,.61,.52);
    vec3 glow=vec3(1.,.57,.31);
    vec3 glint=vec3(1.,.8,.36);
    if(phase==1){
      color=mix(vec3(.14,.29,.38),vec3(.59,.68,.75),depth);
      haze=vec3(.98,.83,.75); glow=vec3(1.,.72,.46); glint=vec3(1.,.95,.77);
    } else if(phase==2){
      color=mix(vec3(.08,.27,.37),vec3(.43,.68,.82),depth);
      haze=vec3(.61,.8,.9); glow=vec3(.47,.74,.9); glint=vec3(.74,.91,1.);
    } else if(phase==3){
      color=mix(vec3(.012,.03,.062),vec3(.09,.15,.27),depth);
      haze=vec3(.21,.28,.42); glow=vec3(.12,.22,.34); glint=vec3(.4,.56,.75);
    }
    color=mix(color,glow,pow(h,9.)*.7*(1.-veil));
    color+=(phase==3 ? .05 : .12)*(wave-.75);
    color+=glint*pow(h,128.)*smoothstep(.76,1.17,wave)*(1.-veil);
    color=mix(color,haze,smoothstep(400.,2500.,length(d))*.58);
    if(veil>0.){
      float fogDist=length(d)*density;
      color=mix(color,mist*(.58+.24*depth),veil*.46);
      color=mix(color,mist,1.-exp(-fogDist*fogDist));
    }
    gl_FragColor=vec4(color,1.);
  }
`;

export function createRidges(i, e) {
  const n = [1500, 2060, 2750, 3440],
    r = new MeshBasicMaterial({
      vertexColors: true,
      side: DoubleSide,
      fog: false,
    }),
    a = n.map((o, s) => {
      const f = [],
        c = [],
        u = [],
        l = new Float32Array(1024);
      for (let v = 128; v >= 1; v /= 2) {
        const g = Array.from(
          {
            length: 1024 / v,
          },
          () => (e() - 0.5) * Math.pow(v * 2, 0.78),
        );
        for (let d = 0; d < 1024; d++) {
          const m = Math.floor(d / v);
          l[d] += MathUtils.lerp(g[m], g[(m + 1) % g.length], (d % v) / v);
        }
      }
      for (let v = 0; v <= 1024; v++) {
        const g = (v * 2 * Math.PI) / 1024,
          d = Math.cos(g),
          m = Math.sin(g),
          w = Math.pow(Math.max(0, d * SUNSET_DIR.x + m * SUNSET_DIR.z), 4),
          P = Math.max(45, 128 + l[v % 1024] * 1.6) * (1 + s * 0.9) * (1 - 0.52 * w);
        if ((c.push(w), f.push(d * o, -15, m * o, d * o, P, m * o), v < 1024)) {
          const b = 2 * v;
          u.push(b, b + 1, b + 2, b + 2, b + 1, b + 3);
        }
      }
      const h = new BufferGeometry();
      h.setAttribute('position', new Float32BufferAttribute(f, 3));
      const p = new Float32BufferAttribute(new Float32Array(1025 * 6), 3);
      return (
        h.setAttribute('color', p),
        h.setIndex(u),
        i.add(new Mesh(h, r)),
        {
          sunFacing: c,
          colors: p,
        }
      );
    });
  return (o, s) => {
    const f = TIME_LOOK[o],
      c = new Color(f.glow),
      u = new Color(f.haze),
      l = hazeColor(new Color(), o, s),
      h = new Color();
    a.forEach(({ colors: p, sunFacing: v }, g) => {
      for (let d = 0; d <= 1024; d++) {
        const m = v[d] * (0.13 + g * 0.16),
          w = WEATHER_LOOK[s].haze * (0.8 + 0.115 * g);
        (h.setHex(f.layers[g]).lerp(c, m).lerp(l, w),
          p.setXYZ(d * 2 + 1, h.r, h.g, h.b),
          h.lerp(u, 0.29 * (1 - w)),
          p.setXYZ(d * 2, h.r, h.g, h.b));
      }
      p.needsUpdate = true;
    });
  };
}

export function createEnvironment(i) {
  const e = document.createElement('canvas').getContext('2d');
  ((e.canvas.width = 1024), (e.canvas.height = 512));
  const t = e.createLinearGradient(0, 0, 0, 512);
  for (const [r, a] of [
    [0, '#5266a7'],
    [0.3, '#c7ccee'],
    [0.415, '#ffae85'],
    [0.468, '#fff7cb'],
    [0.47, '#66485b'],
    [0.5, '#171927'],
    [0.56, '#73616b'],
    [1, '#131422'],
  ])
    t.addColorStop(r, a);
  ((e.fillStyle = t), e.fillRect(0, 0, 1024, 512));
  for (let r = 0; r < 1024; r++)
    ((e.fillStyle = '#242337'), e.fillRect(r, 251, 1, -18 - 13 * Math.sin(r * 0.029) - i() * 7));
  ((e.fillStyle = '#fff0cd'),
    e.fillRect(0, 257, 1024, 4),
    (e.fillStyle = '#28303b'),
    e.fillRect(0, 263, 1024, 12));
  const n = new CanvasTexture(e.canvas);
  return ((n.mapping = EquirectangularReflectionMapping), (n.colorSpace = SRGBColorSpace), n);
}

export function createFoliageTint(i) {
  let e = true,
    t,
    n;
  return (
    i.addEventListener('childadded', () => {
      e = true;
    }),
    (r, a) => {
      if (!e && t === r && n === a) return;
      const o = new Color(r === 'night' ? 7375049 : r === 'morning' ? 16774377 : 16777215);
      (a === 'rain' && o.multiplyScalar(0.78),
        a === 'snow' && o.multiplyScalar(1.45),
        i.traverse((s) => {
          s instanceof InstancedMesh &&
            s.geometry instanceof PlaneGeometry &&
            s.material instanceof MeshBasicMaterial &&
            s.material.alphaTest > 0 &&
            s.material.color.copy(o);
        }),
        (e = false),
        (t = r),
        (n = a));
    }
  );
}

export function createSky(i, e) {
  const t = {
      sun: {
        value: SUNSET_DIR,
      },
      grain: {
        value: grainTexture(e),
      },
      time: {
        value: 0,
      },
      phase: {
        value: 0,
      },
      veil: {
        value: 0,
      },
      density: {
        value: 0,
      },
      mist: {
        value: new Color(),
      },
    },
    n = new Mesh(
      new SphereGeometry(5e3, 48, 24),
      new ShaderMaterial({
        uniforms: t,
        vertexShader: WORLD_VERT,
        fragmentShader: SKY_FRAG,
        side: BackSide,
        depthWrite: false,
      }),
    );
  ((n.frustumCulled = false), (n.renderOrder = 10));
  const r = new Mesh(
    new PlaneGeometry(7200, 7200),
    new ShaderMaterial({
      uniforms: t,
      vertexShader: WORLD_VERT,
      fragmentShader: WATER_FRAG,
    }),
  );
  ((r.rotation.x = -Math.PI / 2), (r.renderOrder = 9));
  const a = new Group();
  (a.add(r), i.add(n, a));
  const o = createRidges(a, e);
  i.environment = createEnvironment(e);
  const s = createPrecipitation(i),
    f = createFoliageTint(i);
  let c, u;
  const l = {
    sunset: 0,
    morning: 1,
    day: 2,
    night: 3,
  };
  return Object.assign(
    (p, v, g = 'sunset', d = 'clear', m = 0) => {
      (n.position.copy(p.position),
        (t.time.value = v),
        (g !== c || d !== u) &&
          ((t.phase.value = l[g]),
          (t.sun.value = TIME_LOOK[g].direction),
          (t.veil.value = WEATHER_LOOK[d].haze),
          (t.density.value = WEATHER_LOOK[d].density),
          hazeColor(t.mist.value, g, d).convertLinearToSRGB(),
          o(g, d),
          (c = g),
          (u = d)),
        f(g, d),
        s(v, d, m, g === 'night'));
    },
    {
      backdrop: a,
      water: r.material,
    },
  );
}
