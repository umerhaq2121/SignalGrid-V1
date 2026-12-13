# Task: Find and fix bugs across the SignalGrid backend & frontend, then run the app

## Bug-Fix Steps
- [x] Fix `_clean_domain()` IPv6 mangling in backend/services/network_services.py (preserve IPv6 literals, only strip legacy `host:port`)
- [x] Replace deprecated `asyncio.get_event_loop()` with `asyncio.get_running_loop()` in execute_api_perf_probe
- [x] Remove invalid `allow_credentials=True` from CORS middleware in backend/main.py (incompatible with `allow_origins=["*"]`)
- [x] Simplify redundant `except (asyncio.TimeoutError, OSError, Exception)` to `except Exception` in ping_sweep_probe
- [x] Re-verify backend compiles with `python -m py_compile`
- [x] Re-verify frontend still builds with `npm run build`
- [x] Launch backend (uvicorn port 8000) and frontend (vite port 3000)
- [ ] Fix IPv6 regex to support compressed forms (e.g. `2001:db8::1`, `::1`) in backend schemas.py + frontend validation.ts
- [ ] Re-verify backend IPv6 ping + frontend build after IPv6 fix

## Verification Notes
- Backend: `python -m py_compile` passes before edits
- Frontend: `npm run build` passes before edits
- Edits are minimal and localized; no API contract changes

