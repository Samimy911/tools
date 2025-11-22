***How the schema supports multiple positions per profile***



profiles table stores one row per person.



positions table stores as many rows as needed, each with profile\_id FK referencing profiles.id. This is a classic one-to-many relationship. display\_order records the order of positions on the resume.



**How jQuery enhances the form UI**



The script dynamically adds/removes position blocks in the UI (addPositionBlock()), naming their inputs as positions\[index]\[field] so PHP receives them as an array of positions.



Edit loads existing profile + positions via AJAX (get\_profile.php) and repopulates the form with position blocks.



Submit is done via AJAX to save\_profile.php which responds with JSON indicating success; after save the page reloads to refresh profile list. (You can change to a full-page submit if preferred.)



**Full CRUD flow**



Create: Fill form, add one or more positions via Add Position button, click Save. save\_profile.php inserts into profiles then inserts positions.



Read: index.php lists profiles. Clicking a profile's Edit uses get\_profile.php to fetch and populate the form with profile + positions. You can also implement a dedicated "view profile" page if desired.



Update: Edit values in the form and hit Save. save\_profile.php detects profile\_id and updates the profile record. It deletes previous positions for that profile and re-inserts the posted positions (simple approach to keep ordering aligned).



Delete: Click Delete. delete\_profile.php deletes the profile row; positions rows are removed by the FK ON DELETE CASCADE.



**Security \& production notes**



Use prepared statements (done above) to prevent SQL injection.



Validate and sanitize input server-side (basic checks are shown; add stronger validation as needed).



Consider CSRF protection (CSRF token) for production.



Limit input lengths and use proper HTML5 validation for UX.



For large apps, implement separate update vs create endpoints and consider partial updates for positions to avoid wiping \& re-inserting if you want to preserve position IDs.



Add authentication/authorization if these resumes are private.

