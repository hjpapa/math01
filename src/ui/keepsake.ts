import { $ } from './dom';

/** Browsers inside other apps, and pages inside frames, often refuse downloads. */
const direct = !matchMedia('(pointer: coarse)').matches && window.self === window.top;

function download(blob: Blob, name: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 20000);
}

/** Save a file at once where that works. */
export const saveBlob = download;

/** Hand over a picture: a download on a desktop, otherwise a sheet to press, save or share. */
export function keep(blob: Blob, name: string, preview = false) {
  if (direct && !preview) {
    download(blob, name);
    return;
  }
  const sheet = $<HTMLDialogElement>('keepsake'),
    image = $<HTMLImageElement>('keepsake-image'),
    url = URL.createObjectURL(blob),
    file = new File([blob], name, { type: blob.type }),
    share = $('keepsake-share');
  image.src = url;
  share.hidden = !(typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] }));
  share.onclick = () => navigator.share({ files: [file], title: 'CHUNGJU DRIVE' }).catch(() => {});
  $('keepsake-save').onclick = () => download(blob, name);
  $('keepsake-close').onclick = () => sheet.close();
  sheet.onclose = () => {
    image.removeAttribute('src');
    URL.revokeObjectURL(url);
  };
  sheet.showModal();
}
