R3 LPG SECURE ATTENDANCE WEBSITE - STARTER

FILES
- index.html: GitHub Pages frontend. Camera is requested by the top-level HTTPS GitHub Pages website.
- AppsScript_API_Additions.gs: API endpoints to add to the existing bound Apps Script project.

IMPORTANT SETUP
1. Create a GitHub repository named r3-lpg-attendance.
2. Upload index.html and enable Settings > Pages > Deploy from branch > main / root.
3. Copy the HTTPS GitHub Pages URL.
4. In Apps Script, add AppsScript_API_Additions.gs contents. This replaces the existing doGet() function; do not keep two doGet functions.
5. Deploy Apps Script as Web app, Execute as Me, access Anyone. Create a NEW VERSION.
6. Copy the /exec URL and replace API_URL in index.html, then commit the change to GitHub.
7. Test first using a TEST employee or an agreed test record. Verify ATTENDANCE LOG and selfie folder before using for payroll.

SECURITY NOTE
This starter uses a shared QR and employee-name selection, which is not strong identity verification. Anyone with the public page can attempt a submission. Before production, add a per-employee PIN or another verification method, rate limits, and an admin review process. Do not expose the spreadsheet itself publicly.

CAMERA
Open the GitHub Pages HTTPS URL directly in Safari/Chrome, not inside Messenger. Grant Camera and Location permissions.
