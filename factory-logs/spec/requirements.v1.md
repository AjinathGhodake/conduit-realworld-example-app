# Requirements v1

## R1
On every article page, a signed-in user sees a 'Save for later' button.
- WHEN a signed-in user visits any article page THEN they see a button labeled 'Save for later'.

## R2
Clicking the 'Save for later' button saves the article for the signed-in user.
- WHEN a signed-in user clicks the 'Save for later' button on an article page THEN the article is saved to their reading list.
- WHEN the article is successfully saved THEN the button label changes to 'Saved'.

## R3
Clicking the 'Saved' button removes the article from the user's reading list.
- WHEN a signed-in user clicks the 'Saved' button on an article page THEN the article is removed from their reading list.
- WHEN the article is successfully removed THEN the button label reverts to 'Save for later'.

## R4
A new page at /reading-list displays the user's saved articles.
- WHEN a signed-in user navigates to /reading-list THEN they see a list of their saved articles.
- WHEN the list contains articles THEN each article displays its title, author, and the date it was saved.
- WHEN the list is empty THEN the page displays the text 'Nothing saved yet'.

## R5
Saved articles on /reading-list are ordered newest saved first.
- WHEN a signed-in user views /reading-list THEN articles appear in descending order of their save timestamp.

## R6
The navigation bar shows 'Reading list (N)' for signed-in users, where N is the number of saved articles.
- WHEN a signed-in user is on any page with the navigation bar visible THEN the navigation bar displays 'Reading list (N)' where N equals the count of their saved articles.
- WHEN a signed-out user is on any page with the navigation bar visible THEN the navigation bar does not display 'Reading list (N)'.

## R7
POST /api/articles/:slug/save saves the article for the signed-in user.
- WHEN a signed-in user sends a POST request to /api/articles/:slug/save THEN the article with the given slug is saved to their reading list.
- WHEN a signed-out user sends a POST request to /api/articles/:slug/save THEN the server returns HTTP 401.
- WHEN the same article is saved twice by the same user THEN only one record exists in the reading list (no duplicates).

## R8
DELETE /api/articles/:slug/save removes the article from the user's reading list.
- WHEN a signed-in user sends a DELETE request to /api/articles/:slug/save THEN the article with the given slug is removed from their reading list.
- WHEN a signed-out user sends a DELETE request to /api/articles/:slug/save THEN the server returns HTTP 401.

## R9
GET /api/user/reading-list returns the user's saved articles.
- WHEN a signed-in user sends a GET request to /api/user/reading-list THEN the server returns their saved articles, newest saved first.
- WHEN a signed-out user sends a GET request to /api/user/reading-list THEN the server returns HTTP 401.

## R10
A user can save at most 50 articles.
- WHEN a signed-in user attempts to save a 51st article THEN the server rejects the request and returns HTTP 403.
- WHEN a signed-in user has exactly 50 saved articles and tries to save another THEN the server returns HTTP 403 and the reading list remains unchanged.

## Assumptions
- The 'Save for later' button is only visible to signed-in users (not signed-out users).
- The reading list is per-user and isolated; users cannot see others' saved articles.
- The save timestamp is stored at the time of the POST /api/articles/:slug/save request.
- The 51st article limit is enforced server-side; the frontend should not attempt to save beyond 50.
- The 'Reading list (N)' count reflects only the number of saved articles, not favorites or other actions.
- Existing functionality (e.g., favorites, comments, authentication) remains unchanged and unaffected.
- The slug uniquely identifies an article (as per existing codebase conventions).
