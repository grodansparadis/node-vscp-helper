# Changes in node-vscp-helper

Every change that goes into a release is listed here, newest release first.
Add each change under **Unreleased** when it is made. When a release is
tagged, rename **Unreleased** to the version and date, and start a new
**Unreleased** section above it.

## Unreleased

## v1.0.7 - 2026-12-29

- README: newer npm versions block install scripts; approve node-vscp-helper and koffi and rebuild

## v1.0.6 - 2026-12-29

- `eventExToJSON`, `eventExToXML`, `eventExFromJSON` and `eventExFromXML`, and raw bindings for `vscphlp_convertJSONToEvent(Ex)` and `vscphlp_convertXMLToEvent(Ex)` (196 helper functions); tests in test/convert.test.js. Reading JSON and XML needs libvscphelper 16.0.0.326 or later
- vscp-helper-lib submodule updated to v16.0.0.326 (packages install under /usr instead of /usr/usr; event dates read from JSON and XML are no longer a month late)
- README: install section (the bindings are published; libvscphelper from apt.vscp.org; VSCPHELPER_LIB for the /usr/usr packages before 16.0.0.326) and the current export count
- Docs: link to the documentation at the top of the README
- Updated the CI Node.js matrix to 22 and 24 for the node-gyp 13 toolchain.

## v1.0.5 - 2026-12-01

- vscp-helper-lib submodule updated to v16.0.0.304; added binding for `vscphlp_setKeepAlive` (192 helper functions)
- Excluded .codacy and .github from the npm package
- Bindings for all 191 helper functions: vscp-helper-lib dd468b3 exports the functions that were declared under other names (`vscphlp_getMeasurementSensorIndex`, `vscphlp_convertLevel1MeasurementToLevel2*`, `vscphlp_shutDownServer`) and the 12 that were missing (UDP frame, encryption token, data-from-string and set-to-now functions); signatures regenerated
- Measurement unit conversion: `convertMeasurementUnit`, `getMeasurementUnitInfo`, `convertMeasurementEx` (unit table of the helper library) and `loadUnitExpressions`, `loadUnitExpressionsFromString`, `convertMeasurementUnitExpr`, `evalUnitExpression` (expressions loaded at runtime). Needs libvscphelper 16.0.0.292 or later; vscp-helper-lib submodule and signatures updated. Tests in test/units.test.js
- Updated vulnerable development dependencies.
- Kept node-gyp on its Node 20-compatible 12.x release line for CI support.
- Added tests (929a68f)
- Security updates (69ec5bf)
- added packa-lock again (24b0353)
- Removed patreon from funding (81e2f4c)
- Bump picomatch (cbc6dde)
- Bump flatted from 3.3.1 to 3.4.2 (f9714d7)
- Bump minimatch (7934270)
- Bump tar, node-gyp and npm-check-updates (b3099fc)
- Security update (579047e)
- Bump js-yaml from 4.1.0 to 4.1.1 (175a820)

## v1.0.4 - 2024-07-30

- Fixed known vulnerabilities (2d6f91c)
- Bump braces from 3.0.2 to 3.0.3 (65f7a6b)
- Bump ip from 1.1.8 to 1.1.9 (d5b693f)
- Bump word-wrap from 1.2.3 to 1.2.4 (23acda6)
- Bump yaml from 2.2.1 to 2.2.2 (112b19f)
- Bump cacheable-request from 6.1.0 to 10.2.7 (0d31111)
- Bump http-cache-semantics from 4.1.0 to 4.1.1 (d66326b)
- Bump minimatch from 3.0.4 to 3.1.2 (b311125)
- Bump json5 from 2.2.1 to 2.2.3 (a9a9371)
