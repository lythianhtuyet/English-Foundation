What these files are
hear.js      Our own code: finds how likely each sound of a sentence was really said.
ort.js, ort-wasm.js, ort.wasm      ONNX Runtime Web 1.22.0 (MIT licence, Microsoft). Runs the network in the browser.
encoder.onnx, decoder.onnx, joiner.onnx      sherpa-onnx-kws-zipformer-zh-en-3M-2025-12-20 from the k2-fsa/sherpa-onnx project on GitHub.
Nothing here sends the learner's voice anywhere.

words.txt: British pronunciations from misaki 0.7.4 (Apache 2.0). The words were chosen with wordfreq 3.1.1 (data CC BY-SA 4.0).
