// Polyfills for Jest testing environment

// TextEncoder/TextDecoder polyfill for Node.js
import { TextEncoder, TextDecoder } from 'util';

if (typeof global.TextEncoder === 'undefined') {
  global.TextEncoder = TextEncoder;
}

if (typeof global.TextDecoder === 'undefined') {
  global.TextDecoder = TextDecoder as any;
}

// Crypto polyfill for Node.js
if (typeof global.crypto === 'undefined') {
  const { webcrypto } = require('crypto');
  global.crypto = webcrypto as any;
}

// Performance polyfill
if (typeof global.performance === 'undefined') {
  const { performance } = require('perf_hooks');
  global.performance = performance;
}

// Request/Response polyfill for fetch
if (typeof global.Request === 'undefined') {
  global.Request = class Request {
    constructor(public url: string, public init?: RequestInit) {}
  } as any;
}

if (typeof global.Response === 'undefined') {
  global.Response = class Response {
    constructor(public body?: any, public init?: ResponseInit) {}
    ok = true;
    status = 200;
    statusText = 'OK';
    json() {
      return Promise.resolve(this.body);
    }
    text() {
      return Promise.resolve(String(this.body));
    }
    blob() {
      return Promise.resolve(new Blob([this.body]));
    }
  } as any;
}

// Headers polyfill
if (typeof global.Headers === 'undefined') {
  global.Headers = class Headers {
    private headers: Record<string, string> = {};
    
    constructor(init?: HeadersInit) {
      if (init) {
        if (Array.isArray(init)) {
          init.forEach(([key, value]) => {
            this.headers[key.toLowerCase()] = value;
          });
        } else if (typeof init === 'object') {
          Object.entries(init).forEach(([key, value]) => {
            this.headers[key.toLowerCase()] = value;
          });
        }
      }
    }
    
    append(name: string, value: string) {
      this.headers[name.toLowerCase()] = value;
    }
    
    delete(name: string) {
      delete this.headers[name.toLowerCase()];
    }
    
    get(name: string) {
      return this.headers[name.toLowerCase()] || null;
    }
    
    has(name: string) {
      return name.toLowerCase() in this.headers;
    }
    
    set(name: string, value: string) {
      this.headers[name.toLowerCase()] = value;
    }
    
    forEach(callback: (value: string, key: string) => void) {
      Object.entries(this.headers).forEach(([key, value]) => {
        callback(value, key);
      });
    }
  } as any;
}

// AbortController polyfill
if (typeof global.AbortController === 'undefined') {
  global.AbortController = class AbortController {
    signal = {
      aborted: false,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    };
    
    abort() {
      this.signal.aborted = true;
    }
  } as any;
}

// FormData polyfill
if (typeof global.FormData === 'undefined') {
  global.FormData = class FormData {
    private data: Map<string, any> = new Map();
    
    append(name: string, value: any) {
      this.data.set(name, value);
    }
    
    delete(name: string) {
      this.data.delete(name);
    }
    
    get(name: string) {
      return this.data.get(name);
    }
    
    getAll(name: string) {
      return [this.data.get(name)].filter(Boolean);
    }
    
    has(name: string) {
      return this.data.has(name);
    }
    
    set(name: string, value: any) {
      this.data.set(name, value);
    }
    
    forEach(callback: (value: any, key: string) => void) {
      this.data.forEach(callback);
    }
  } as any;
}

// File and Blob polyfills
if (typeof global.File === 'undefined') {
  global.File = class File extends Blob {
    name: string;
    lastModified: number;
    
    constructor(bits: BlobPart[], name: string, options?: FilePropertyBag) {
      super(bits, options);
      this.name = name;
      this.lastModified = options?.lastModified || Date.now();
    }
  } as any;
}

if (typeof global.Blob === 'undefined') {
  global.Blob = class Blob {
    size: number;
    type: string;
    
    constructor(parts: BlobPart[] = [], options: BlobPropertyBag = {}) {
      this.size = parts.reduce((size, part) => {
        if (typeof part === 'string') {
          return size + part.length;
        }
        return size + (part as any).byteLength || 0;
      }, 0);
      this.type = options.type || '';
    }
    
    slice(start?: number, end?: number, contentType?: string) {
      return new Blob([], { type: contentType });
    }
    
    stream() {
      return new ReadableStream();
    }
    
    text() {
      return Promise.resolve('');
    }
    
    arrayBuffer() {
      return Promise.resolve(new ArrayBuffer(0));
    }
  } as any;
}

// ReadableStream polyfill
if (typeof global.ReadableStream === 'undefined') {
  global.ReadableStream = class ReadableStream {
    constructor(source?: any) {}
    
    getReader() {
      return {
        read: () => Promise.resolve({ done: true, value: undefined }),
        releaseLock: () => {},
        cancel: () => Promise.resolve(),
      };
    }
    
    cancel() {
      return Promise.resolve();
    }
  } as any;
}

// CustomEvent polyfill
if (typeof global.CustomEvent === 'undefined') {
  global.CustomEvent = class CustomEvent extends Event {
    detail: any;
    
    constructor(type: string, options: CustomEventInit = {}) {
      super(type, options);
      this.detail = options.detail;
    }
  } as any;
}

// MutationObserver polyfill
if (typeof global.MutationObserver === 'undefined') {
  global.MutationObserver = class MutationObserver {
    constructor(callback: MutationCallback) {}
    
    observe(target: Node, options?: MutationObserverInit) {}
    
    disconnect() {}
    
    takeRecords() {
      return [];
    }
  } as any;
}

// DOMRect polyfill
if (typeof global.DOMRect === 'undefined') {
  global.DOMRect = class DOMRect {
    x: number;
    y: number;
    width: number;
    height: number;
    top: number;
    right: number;
    bottom: number;
    left: number;
    
    constructor(x = 0, y = 0, width = 0, height = 0) {
      this.x = x;
      this.y = y;
      this.width = width;
      this.height = height;
      this.top = y;
      this.right = x + width;
      this.bottom = y + height;
      this.left = x;
    }
    
    toJSON() {
      return {
        x: this.x,
        y: this.y,
        width: this.width,
        height: this.height,
        top: this.top,
        right: this.right,
        bottom: this.bottom,
        left: this.left,
      };
    }
  } as any;
}

// Range polyfill
if (typeof global.Range === 'undefined') {
  global.Range = class Range {
    startContainer: Node | null = null;
    startOffset: number = 0;
    endContainer: Node | null = null;
    endOffset: number = 0;
    collapsed: boolean = true;
    commonAncestorContainer: Node | null = null;
    
    setStart(node: Node, offset: number) {
      this.startContainer = node;
      this.startOffset = offset;
    }
    
    setEnd(node: Node, offset: number) {
      this.endContainer = node;
      this.endOffset = offset;
    }
    
    selectNode(node: Node) {
      this.startContainer = node.parentNode;
      this.endContainer = node.parentNode;
    }
    
    selectNodeContents(node: Node) {
      this.startContainer = node;
      this.endContainer = node;
    }
    
    collapse(toStart?: boolean) {
      this.collapsed = true;
    }
    
    getBoundingClientRect() {
      return new DOMRect();
    }
    
    getClientRects() {
      return [];
    }
  } as any;
}

// Selection polyfill
if (typeof global.Selection === 'undefined') {
  global.Selection = class Selection {
    anchorNode: Node | null = null;
    anchorOffset: number = 0;
    focusNode: Node | null = null;
    focusOffset: number = 0;
    isCollapsed: boolean = true;
    rangeCount: number = 0;
    type: string = 'None';
    
    addRange(range: Range) {}
    
    removeAllRanges() {}
    
    removeRange(range: Range) {}
    
    getRangeAt(index: number) {
      return new Range();
    }
    
    collapse(node: Node | null, offset?: number) {}
    
    extend(node: Node, offset: number) {}
    
    selectAllChildren(node: Node) {}
    
    toString() {
      return '';
    }
  } as any;
}

// getSelection polyfill
if (typeof global.getSelection === 'undefined') {
  global.getSelection = () => new Selection();
}

export {};