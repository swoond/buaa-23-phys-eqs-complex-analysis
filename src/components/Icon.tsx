const paths = {
  book: 'M4 4h6a2 2 0 0 1 2 2v14a3 3 0 0 0-3-3H4z M20 4h-6a2 2 0 0 0-2 2v14a3 3 0 0 1 3-3h5z',
  search: 'M16 16l4 4 M17.5 11a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z',
  chevron: 'm9 5 7 7-7 7',
  menu: 'M4 6h16M4 12h16M4 18h16',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  note: 'M13 5H5v15h15v-8M10 14l1-4 7-7 3 3-7 7z',
  bookmark: 'M6 4h12v16l-6-4-6 4z',
  check: 'm5 12 4 4L19 6',
  clock: 'M12 8v4l3 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  close: 'm6 6 12 12M18 6 6 18',
  flask: 'M10 3h4M11 3v7l-5 7a2 2 0 0 0 2 3h8a2 2 0 0 0 2-3l-5-7V3 M8 15h8',
  reset: 'M4 11a8 8 0 1 1 2 7M4 5v6h6',
  spark: 'M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8L12 3Z',
  download: 'M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4',
}

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}
