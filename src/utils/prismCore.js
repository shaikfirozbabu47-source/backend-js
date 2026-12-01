import Prism from 'prismjs'

if (typeof globalThis !== 'undefined' && !globalThis.Prism) {
  globalThis.Prism = Prism
}

export default Prism
