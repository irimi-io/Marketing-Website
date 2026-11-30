const columns = 8;
const rows = 6;
const changedColumn = 5;
const changedRows = [2, 3];

function describeSpeck(column, row) {
  const wave = Math.sin((column + row * 0.6) * 0.9);
  const isChanged = column === changedColumn && changedRows.includes(row);
  const tone = row % 2 === 0 ? 'near' : 'far';
  return {
    left: `${column * 12 + 4}%`,
    top: `${row * 15 + 8 + wave * 4}%`,
    size: `${8 + Math.round((wave + 1) * 3)}px`,
    delay: `${(column * 0.25 + row * 0.15).toFixed(2)}s`,
    tone: isChanged ? 'changed' : tone,
  };
}

function placeSpecks(field) {
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const speck = describeSpeck(column, row);
      const element = document.createElement('span');
      element.className = `speck speck-${speck.tone}`;
      element.style.setProperty('--left', speck.left);
      element.style.setProperty('--top', speck.top);
      element.style.setProperty('--size', speck.size);
      element.style.setProperty('--delay', speck.delay);
      field.append(element);
    }
  }
}

placeSpecks(document.querySelector('.specks'));
