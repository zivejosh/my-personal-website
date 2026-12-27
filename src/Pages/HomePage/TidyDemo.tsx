import { useState } from 'react';
import { flushSync } from 'react-dom';

const files = [
  { name: 'notes.pdf', folder: 'Documents' },
  { name: 'setup(3).exe', folder: 'Installers' },
  { name: 'mystery.zip', folder: 'Archives' },
  { name: 'notes (1).pdf', folder: 'Documents' },
  { name: 'IMG_2041.jpg', folder: 'Pictures' },
  { name: 'driver_old.exe', folder: 'Installers' },
  { name: 'notes (2).pdf', folder: 'Documents' },
  { name: 'untitled-1.zip', folder: 'Archives' },
];
const folders = ['Documents', 'Installers', 'Archives', 'Pictures'];

function FileList({ items }: { items: typeof files }) {
  return (
    <ul className="files">
      {items.map(({ name }) => (
        <li key={name} style={{ viewTransitionName: `file-${files.findIndex((file) => file.name === name)}` }}>{name}</li>
      ))}
    </ul>
  );
}

/** A toy version of Tori: sorts a messy Downloads folder, and can always undo it. */
function TidyDemo() {
  const [isTidy, setIsTidy] = useState(false);

  const toggle = () => {
    const update = () => setIsTidy(!isTidy);
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Lets the browser slide each file to its new place, where that's supported.
    if (document.startViewTransition && !reduceMotion) {
      document.startViewTransition(() => flushSync(update));
    } else {
      update();
    }
  };

  return (
    <div className="tidy">
      <div className="tidy-bar">
        <strong>Downloads</strong>
        <button type="button" className="btn btn-primary" onClick={toggle}>{isTidy ? 'Undo' : 'Tidy up'}</button>
      </div>
      <div className="tidy-body">
        {isTidy
          ? folders.map((folder) => (
              <div key={folder} className="folder">
                <strong>{folder}</strong>
                <FileList items={files.filter((file) => file.folder === folder)} />
              </div>
            ))
          : <FileList items={files} />}
      </div>
      <p className="muted" role="status">{isTidy ? '8 files sorted into 4 folders.' : '8 unsorted files.'}</p>
    </div>
  );
}

export default TidyDemo;
