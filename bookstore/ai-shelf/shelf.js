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

function bookCard(book, directory) {
  if (!book || typeof book.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(book.id) || !book.title) {
    throw new Error('Invalid shelf entry');
  }
  const reader = new URL('../../', location.href);
  reader.searchParams.set('src', directory + book.id + '.scene');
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

// The scheduled workflow publishes a data-only branch in the public Pages repository.
const feed = 'https://raw.githubusercontent.com/yuya-narita/scene/ai-shelf-feed/';
async function catalogue(url, directory, optional = false) {
  const response = await fetch(url, {cache: 'no-cache', signal: AbortSignal.timeout(12000)});
  if (optional && response.status === 404) return [];
  if (!response.ok) throw new Error('Catalogue unavailable');
  const books = await response.json();
  return books.map(book => bookCard(book, directory));
}

async function loadShelf() {
  retry.hidden = true;
  statusLine.textContent = '蔵書を読み込み中…';
  const local = catalogue('./catalog.json', './bookstore/ai-shelf/books/');
  const daily = catalogue(feed + 'catalog.json', feed + 'books/', true);
  const [newBooks, originals] = await Promise.allSettled([daily, local]);
  const cards = [newBooks, originals].flatMap(result => result.status === 'fulfilled' ? result.value : []);
  shelf.replaceChildren(...cards);
  const failed = [newBooks, originals].some(result => result.status === 'rejected');
  statusLine.textContent = failed ? '蔵書の一部を取得できませんでした。' :
    cards.length ? '全' + cards.length + '冊' : 'ただいま開架準備中です。';
  retry.hidden = !failed;
}

retry.addEventListener('click', loadShelf);
loadShelf();
