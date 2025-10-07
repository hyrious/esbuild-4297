# esbuild-4297

`vite build` [output](./dist/esbuild-4297.iife.js):

```js
var __spreadValues = (a, b2) => {...}; // <-- Helper functions are outside!
var Foo = (function(exports) {...})({});
```
