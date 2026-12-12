# Requirements v1

## R1
Signed-in users see a 'Save for later' button on every article page.
- WHEN a signed-in user visits any article page THEN they see a button labeled 'Save for later'.

## R2
Clicking 'Save for later' saves the article for the user.
- WHEN a signed-in user clicks the 'Save for later' button on an article page THEN the article is saved to their reading list.
- WHEN the article is successfully saved THEN the button label changes to 'Saved'.

## R3
Clicking 'Saved' removes the article from the user's reading list.
- WHEN a signed-in user clicks the 'Saved' button on an article page THEN the article is removed from their reading list.
- WHEN the article is successfully removed THEN the button label reverts to 'Save for later'.

## R4
A new page at /reading-list displays the user's saved articles.
- WHEN a signed-in user navigates to /reading-list THEN they see a list of their saved articles.
- WHEN the list contains articles THEN each article displays title, author, and date saved.
- WHEN the list is empty THEN the page displays 'Nothing saved yet'.

## R5
Saved articles in the reading list are ordered newest saved first.
- WHEN a signed-in user views their reading list THEN articles appear in descending order of save timestamp (newest first).

## R6
The navigation bar shows 'Reading list (N)' for signed-in users, where N is the number of saved articles.
- WHEN a signed-in user is on any page with the navigation bar visible THEN the navigation bar displays 'Reading list (N)' where N equals the count of their saved articles.
- WHEN a signed-out user is on any page with the navigation bar visible THEN the navigation bar does not display 'Reading list (N)' (i.e., the reading list link is absent or not updated).

## R7
POST /api/articles/:slug/save saves an article for the signed-in user.
- WHEN a signed-in user sends a POST request to /api/articles/:slug/save THEN the article is saved to their reading list.
- WHEN a signed-out user sends a POST request to /api/articles/:slug/save THEN the server returns HTTP 401.
- WHEN the same article is saved twice by the same user THEN only one record exists (no duplicate).

## R8
DELETE /api/articles/:slug/save removes an article from the user's reading list.
- WHEN a signed-in user sends a DELETE request to /api/articles/:slug/save THEN the article is removed from their reading list.
- WHEN a signed-out user sends a DELETE request to /api/articles/:slug/save THEN the server returns HTTP 401.

## R9
GET /api/user/reading-list returns the user's saved articles.
- WHEN a signed-in user sends a GET request to /api/user/reading-list THEN the server returns their saved articles in descending order of save timestamp.
- WHEN a signed-out user sends a GET request to /api/user/reading-list THEN the server returns HTTP 401.

## R10
A user can save at most 50 articles.
- WHEN a signed-in user attempts to save a 51st article THEN the server rejects the request and returns HTTP 403.
- WHEN a signed-in user has exactly 50 saved articles and tries to save another article THEN the server returns HTTP 403 and does not save the article.

## Assumptions
- The reading list is per-user and isolated; users cannot see each other's saved articles.
- The 'date saved' displayed on the reading list page is the timestamp when the article was saved (i.e., when the save operation succeeded).
- The 'Save for later' / 'Saved' button state is updated immediately after a successful save/delete operation (no optimistic UI fallback needed).
- The /reading-list page is only accessible to signed-in users; signed-out users are redirected to sign-in or shown 401.
- The navigation bar update for 'Reading list (N)' reflects the current count of saved articles at the time of rendering (e.g., after login or after a save/delete).
- The slug in /api/articles/:slug/save corresponds to the article's slug used in the existing codebase (e.g., Article.slug).
- The existing favorites functionality (e.g., /api/articles/:slug/favorite) remains unchanged and independent of the reading list feature.
