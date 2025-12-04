declare module 'html-to-pdfmake' {
  interface HtmlToPdfmakeOptions {
    defaultStyles?: Record<string, Record<string, unknown>>;
    [key: string]: unknown;
  }
  function htmlToPdfmake(html: string, options?: HtmlToPdfmakeOptions): unknown;
  export = htmlToPdfmake;
}