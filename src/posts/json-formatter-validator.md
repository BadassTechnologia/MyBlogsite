---
title: "JSON Formatter and Validator: Fix the Comma, Then Check the Data"
date: 2026-12-23
category: tech
excerpt: "Use a local JSON formatter and validator, decode common syntax errors and learn when a schema check is needed."
draft: true
---

{add banner image here}

An API returns a wall of text, and a tool tells you there's an unexpected character on line 1. Before you rewrite the payload, make two checks. Can a strict JSON parser read it? If it can, does the parsed object contain the keys and values that the receiving application expects? A formatter makes the first result easier to read. A schema can help answer the second question.

## Try a formatter on your own machine

If you have Python installed, use its standard module with a local file you are allowed to read. In a terminal, run:

    python3 -m json.tool payload.json

The module reads the file and prints indented JSON when it succeeds. Use a separate output filename if you redirect the result. While testing, keep the source intact so you can compare it with the formatted version. Python's standard decoder accepts some extensions by default, including non-finite values such as NaN and Infinity. If your target requires strict JSON, check the original with a strict parser such as JavaScript's JSON.parse and apply the destination's own schema or rules as needed.

You can also test a string in a local JavaScript runtime. This example uses an explicitly chosen string with no account data. Replace it with a permitted sample. The formatter prints a representation of the parsed value.

    const input = '{"sku":"A-17","inStock":true,"quantity":4}'

    try {
      const parsed = JSON.parse(input)
      console.log(JSON.stringify(parsed, null, 2))
    } catch (error) {
      console.error(error.message)
    }

This is a small local tool, so it does not require sending the payload to a third-party site. Do not paste unknown instructions from a page into a developer console. For a project with sensitive records, use the local editor or application tools approved by your organization.

## Three different checks for three different questions

| Check | What it answers | Example |
| --- | --- | --- |
| Format | Can I make this value easier to read? | Indent nested line items and keep array order |
| Syntax | Can the parser read this text as JSON? | Catch an extra comma after the last item |
| Schema | Is the value shaped as this application expects? | Require a string SKU and a nonnegative integer quantity |

A fourth check is business behavior. A quantity can be an integer and still exceed what a customer can buy. That depends on inventory or account rules beyond the document. Validate applications at their normal entry point because tests of an isolated JSON file cannot show what happens after the data is accepted.

## Fix common parser errors

- **Trailing comma.** Remove a comma immediately before the final closing bracket or brace. Commas go between members or elements.
- **Single quotes and unquoted keys.** In the JSON text, put double quotes around object member names and string values. A JavaScript string literal surrounding that JSON can use a different quoting style.
- **Comments.** Move annotations out of strict JSON or use the exact config format the destination supports. An editor may be set to accept JSON with comments while the API expects JSON.
- **Broken escapes.** Check literal newlines, backslashes and embedded double quotes within strings. When data comes from an application, use the language's JSON serializer to construct its payload.
- **Unexpected opening angle bracket.** If the input begins with an HTML page, check the response status and content type. An error page, login redirect or proxy response might be reaching your parser. Open the response in a tool authorized for that request and verify you are reading the intended body.

A parser often points to the first token it cannot reconcile. Look just before that position for a missing quote, a bracket that never closed or an extra comma. If the parser reports a position instead of a line, use your editor to navigate there or inspect a local copy. Changes to line endings and encoding can affect how positions line up. Retest after each deliberate edit so you know what resolved it.

## Add a schema when a formatted payload still fails

Suppose your application imports stock by SKU. A payload containing a string value of “4” for quantity can be perfectly valid JSON. An application that expects a whole number may still reject it. Use a JSON Schema to record the expected fields and types. The example below declares both fields as required and rejects unknown fields because this fictional endpoint expects an exact object.

    {
      "$schema": "https://json-schema.org/draft/2020-12/schema",
      "type": "object",
      "properties": {
        "sku": { "type": "string", "minLength": 1 },
        "quantity": { "type": "integer", "minimum": 0 }
      },
      "required": ["sku", "quantity"],
      "additionalProperties": false
    }

Run it with a validator that supports the stated draft, such as a correctly configured version of Ajv. Test at least one accepted input and a few rejected ones. Try a missing SKU, a negative quantity and a quoted quantity. For an existing interface, check what callers already send before turning on strict rejection of additional properties. That policy makes sense for the fictional stock importer and may break compatibility with a different service.

## Preserve values that a formatter may change

RFC 8259 says object member names should be unique. Parsers can react differently to duplicate names. A routine that reads the object and prints it again may lose one of the entries before you notice there was a duplicate. If duplicate keys are important to your process, select a parser or lint step that reports them in the original text. Keep the original as evidence while debugging.

Large numeric IDs can also change if parsed by a runtime whose numeric type cannot represent every integer in the value's range. In JavaScript, avoid casually parsing and reserializing such documents as a supposedly lossless operation. Check whether the contract lets you represent identifiers as strings, or choose a tool that preserves the required precision. Formatting can also change whitespace and escape representations. Preserve the original bytes if a signature, hash or byte-for-byte comparison depends on them.

### Is an array valid at the top level?

A strict JSON parser can accept an array and other valid JSON values at the top level. The application may demand an object or an array as its own contract. Check that separately from syntax.

### Should I minify JSON after debugging it?

If people review the file directly, indented JSON usually helps. For transport, let the application serialize in its normal format. If another system already compressed or signed the content, make sure you understand what representation it expects before rewriting it.

## A repeatable validation workflow

Keep the original, parse it with the rules your destination uses and format a working copy for inspection. Apply the destination schema, then test a representative request or import against the application's own behavior. When the same error keeps returning, fix the producer that builds the payload. That gives every downstream tool a better starting point.

## References

- [IETF — RFC 8259](https://www.rfc-editor.org/rfc/rfc8259)
- [MDN — JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)
- [Python — json standard library](https://docs.python.org/3/library/json.html)
- [JSON Schema — Draft 2020-12 validation](https://json-schema.org/draft/2020-12/json-schema-validation)
- [Ajv — JSON Schema validator](https://ajv.js.org/)
