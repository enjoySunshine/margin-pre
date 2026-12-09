import type { TreeAdapter, TreeAdapterTypeMap } from '../tree-adapters/interface.js';
import { type DefaultTreeAdapterMap } from '../tree-adapters/default.js';
export interface SerializerOptions<T extends TreeAdapterTypeMap> {
    /**
     * Specifies input tree format.
     *
     * @default `treeAdapters.default`
     */
    treeAdapter?: TreeAdapter<T>;
    /**
     * The [scripting flag](https://html.spec.whatwg.org/multipage/parsing.html#scripting-flag). If set
     * to `true`, `noscript` element content will not be escaped.
     *
     *  @default `true`
     */
    scriptingEnabled?: boolean;
}
/**
 * Serializes an AST node to an HTML string.
 *
 * @example
 *
 * ```js
 * import * as parse5 from 'parse5';
 *
 * const document = parse5.parse('<!DOCTYPE html><html><head></head><body>Hi there!</body></html>');
 *
 * // Serializes a document.
 * const html = parse5.serialize(document);
 *
 * // Serializes the <html> element content.
 * const htmlElement = document.childNodes.find(parse5.defaultTreeAdapter.isElementNode);
 * if (htmlElement) {
 *     const str = parse5.serialize(htmlElement);
 *     console.log(str); //> '<head></head><body>Hi there!</body>'
 * }
 * ```
 *
 * @param node Node to serialize.
 * @param options Serialization options.
 */
export declare function serialize<T extends TreeAdapterTypeMap = DefaultTreeAdapterMap>(node: T['parentNode'], options?: SerializerOptions<T>): string;
/**
 * Serializes an AST element node to an HTML string, including the element node.
 *
 * @example
 *
 * ```js
 * import * as parse5 from 'parse5';
 *
 * const document = parse5.parseFragment('<div>Hello, <b>world</b>!</div>');
 *
 * // Serializes the <div> element.
 * const div = document.childNodes.find(parse5.defaultTreeAdapter.isElementNode);
 * if (div) {
 *     const str = parse5.serializeOuter(div);
 *     console.log(str); //> '<div>Hello, <b>world</b>!</div>'
 * }
 * ```
 *
 * @param node Node to serialize.
 * @param options Serialization options.
 */
export declare function serializeOuter<T extends TreeAdapterTypeMap = DefaultTreeAdapterMap>(node: T['node'], options?: SerializerOptions<T>): string;
