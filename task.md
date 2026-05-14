# SALAM TRANSPORT — Scroll Video Rebuild

## Problem
- Gap between hero video end and stats strip (dark empty area)
- Gap between founder video end and services section
- Videos should play continuously as user scrolls with text overlays

## Architecture Plan
- Use ONE massive scroll container that covers the ENTIRE page
- Both videos are inside it, playing sequentially as user scrolls
- All content sections (services, fleet, routes, etc.) appear AFTER the video scroll sections end
- The video sections need enough height to play the full video
- Key: The sticky video must NOT leave empty space when it unsticks
- Solution: Place content sections INSIDE the scroll zone or immediately after with no gap

## Video Scroll Design
- Hero video: 400vh scroll zone — video plays 0-100% as user scrolls
- Stats strip: Non-sticky, appears naturally after hero video
- Founder video: 350vh scroll zone — plays 0-100%
- After founder ends, services/fleet/routes/etc appear normally
- Between sections: smooth gradient transitions

## Text Overlay Plan (Amazing scroll experience)
### Hero Video (400vh = 4 screens of scrolling)
- Screen 1 (0-25%): "VOYAGER N'A JAMAIS / ÉTÉ AUSSI AGRÉABLE" + CTA
- Screen 2 (25-50%): "CONFORT. SÉCURITÉ. PONCTUALITÉ."
- Screen 3 (50-75%): "DES BUS MODERNES / POUR TOUT LE SÉNÉGAL"
- Screen 4 (75-100%): "SALAM / THI KAO THI KANAM" (motto)

### Founder Video (350vh = 3.5 screens)
- Screen 1 (0-30%): "NOTRE HISTOIRE" + founding story
- Screen 2 (30-60%): "NOTRE MISSION" + mission text
- Screen 3 (60-100%): "NOTRE PROMESSE" + stats

## Fix for gap: 
The real fix is that when progress=1 (video fully played), the sticky container should stay pinned showing the LAST FRAME until the next section scrolls up to cover it. The remaining content flows over it naturally.
