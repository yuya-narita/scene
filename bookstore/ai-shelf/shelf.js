'use strict';
const statusLine = document.querySelector('#status');
const shelf = document.querySelector('#books');
const retry = document.querySelector('#retry');

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function bookCard(book) {
  if (!book || typeof book.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(book.id) || !book.title) {
    throw new Error('Invalid shelf entry');
  }
  const reader = new URL('../../', location.href);
  reader.searchParams.set('src', './bookstore/ai-shelf/books/' + book.id + '.scene');
  const item = document.createElement('li');
  const cover = element('a', '', 'cover');
  cover.href = reader.href;
  cover.append(element('span', book.title));
  const detail = document.createElement('div');
  const read = element('a', '読む', 'read');
  read.href = reader.href;
  read.setAttribute('aria-label', book.title + 'を読む');
  detail.append(element('h2', book.title), element('p', book.author, 'author'), element('p', book.description), read);
  item.append(cover, detail);
  return item;
}

async function loadShelf() {
  retry.hidden = true;
  statusLine.textContent = '蔵書を読み込み中…';
  try {
    const response = await fetch('./catalog.json', {cache: 'no-cache'});
    if (!response.ok) throw new Error('Catalogue unavailable');
    const books = await response.json();
    shelf.replaceChildren(...books.map(bookCard));
    statusLine.textContent = books.length ? '全' + books.length + '冊' : 'ただいま開架準備中です。';
  } catch {
    statusLine.textContent = '蔵書を読み込めませんでした。';
    retry.hidden = false;
  }
}

retry.addEventListener('click', loadShelf);
loadShelf();
