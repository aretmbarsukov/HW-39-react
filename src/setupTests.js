import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'util';

// jsdom (CRA's Jest 27) lacks these globals, react-router v7 needs them.
if (!global.TextEncoder) global.TextEncoder = TextEncoder;
if (!global.TextDecoder) global.TextDecoder = TextDecoder;
