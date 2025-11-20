# Testing Checklist - Recipe Application

**Phase 15: Testing**
**Date Started:** 2025-11-20

---

## How to Test

1. Start the development server: `npm run dev`
2. Open browser to `http://localhost:5173`
3. Go through each section below and check off completed items
4. Document any bugs found in the "Bugs Found" section at the bottom

---

## 1. Authentication Testing

### Sign Up
- [ ] Sign up with valid email and password
- [ ] Sign up with invalid email format (should show error)
- [ ] Sign up with password too short (should show error)
- [ ] Sign up with mismatched passwords (should show error)
- [ ] Verify user is redirected after successful signup
- [ ] Check if profile is created in database

### Login
- [ ] Login with correct credentials
- [ ] Login with incorrect password (should show error)
- [ ] Login with non-existent email (should show error)
- [ ] Verify session persists after page refresh
- [ ] Check if user menu appears after login

### Logout
- [ ] Logout functionality works
- [ ] User is redirected to home page after logout
- [ ] Protected routes redirect to login after logout
- [ ] Session is cleared properly

### Protected Routes
- [ ] Cannot access `/recipe/new` without login (redirects to login)
- [ ] Cannot access `/recipe/:id/edit` without login
- [ ] Cannot access `/favorites` without login
- [ ] Cannot access `/shopping-list` without login
- [ ] Cannot access `/profile` without login
- [ ] After login, user is redirected to intended page

---

## 2. Recipe CRUD Testing

### Create Recipe
- [ ] Can access "Add Recipe" page when logged in
- [ ] All form fields are present and functional
- [ ] Title is required
- [ ] Description is required
- [ ] Image upload works
- [ ] Can add multiple ingredients (dynamic fields)
- [ ] Can remove ingredients
- [ ] Can add multiple instructions (dynamic fields)
- [ ] Can remove instructions
- [ ] Prep time and cook time validation works
- [ ] Servings field accepts numbers only
- [ ] Cuisine dropdown has all options
- [ ] Difficulty dropdown works
- [ ] Form validation shows errors
- [ ] Success message appears after creation
- [ ] Redirected to recipe detail after creation
- [ ] Recipe appears in recipes list

### Read Recipe
- [ ] Recipe list page loads all recipes
- [ ] Recipe cards display correctly
- [ ] Recipe detail page shows all information
- [ ] Image displays (or placeholder if no image)
- [ ] Ingredients list formatted correctly
- [ ] Instructions numbered and formatted
- [ ] Author information displayed
- [ ] Timestamps shown
- [ ] Rating stars display correctly
- [ ] Loading states work

### Update Recipe
- [ ] Edit button only visible to recipe author
- [ ] Edit page pre-fills with existing data
- [ ] Can modify all fields
- [ ] Can upload new image
- [ ] Changes save successfully
- [ ] Redirected to recipe detail after update
- [ ] Changes reflected immediately
- [ ] Cannot edit other users' recipes (permission check)

### Delete Recipe
- [ ] Delete button only visible to recipe author
- [ ] Confirmation dialog appears
- [ ] Cancel button works
- [ ] Confirm button deletes recipe
- [ ] Recipe removed from database
- [ ] Redirected after deletion
- [ ] Cannot delete other users' recipes
- [ ] Related data (reviews, favorites) handled properly

---

## 3. Image Upload Testing

### Upload Functionality
- [ ] Can select image file
- [ ] Image preview shows before upload
- [ ] Only image formats accepted (jpg, jpeg, png, webp)
- [ ] Files over 5MB are rejected (if size limit implemented)
- [ ] Upload progress indicator works
- [ ] Success message after upload
- [ ] Image URL saved to database
- [ ] Image displays on recipe detail page

### Error Handling
- [ ] Error message for invalid file type
- [ ] Error message for failed upload
- [ ] Error message for network issues
- [ ] Can retry after failed upload

### Replace Image
- [ ] Can upload new image to existing recipe
- [ ] Old image is replaced
- [ ] New image displays correctly

---

## 4. Search & Filter Testing

### Text Search
- [ ] Search bar is visible and functional
- [ ] Can search by recipe title
- [ ] Can search by ingredient
- [ ] Search is case-insensitive
- [ ] Results update in real-time (or with debounce)
- [ ] Empty state shows when no results
- [ ] Can clear search

### Category Filter
- [ ] Category filter dropdown/buttons work
- [ ] Filters recipes correctly by category
- [ ] Can select multiple categories (if applicable)
- [ ] Results update correctly

### Cuisine Filter
- [ ] Cuisine filter works
- [ ] All cuisine options available
- [ ] Filters recipes correctly
- [ ] Can combine with other filters

### Difficulty Filter
- [ ] Can filter by Easy/Medium/Hard
- [ ] Results match selected difficulty
- [ ] Filter persists during session

### Time Filter
- [ ] Can filter by cooking time ranges
- [ ] Results match time criteria
- [ ] Combines prep + cook time correctly

### Combined Filters
- [ ] Can use search + filters together
- [ ] Multiple filters work simultaneously
- [ ] Clear all filters button works
- [ ] Active filters are displayed
- [ ] Results count is accurate
- [ ] URL updates with filter parameters (if implemented)

---

## 5. Favorites System Testing

### Add to Favorites
- [ ] Favorite button (heart icon) visible on recipe cards
- [ ] Favorite button visible on recipe detail page
- [ ] Can add recipe to favorites (heart fills in)
- [ ] Optimistic UI update works
- [ ] Favorite persists after page refresh
- [ ] Cannot favorite without being logged in

### Remove from Favorites
- [ ] Can unfavorite a recipe (heart empties)
- [ ] Optimistic UI update works
- [ ] Change persists after refresh

### Favorites Page
- [ ] Can access favorites page
- [ ] Shows all favorited recipes
- [ ] Empty state shows when no favorites
- [ ] Can remove from favorites on this page
- [ ] Can navigate to recipe detail from favorites
- [ ] Layout is responsive

### Favorite Status
- [ ] Favorite icon shows correct state (filled/empty)
- [ ] Status is consistent across all pages
- [ ] Count of favorites updates correctly

---

## 6. Reviews & Ratings Testing

### Add Review
- [ ] Review form visible on recipe detail page
- [ ] Must be logged in to add review
- [ ] Can select star rating (1-5)
- [ ] Can write comment
- [ ] Submit button works
- [ ] Review appears immediately
- [ ] Success message shows
- [ ] Average rating updates
- [ ] Review count updates

### Edit Review
- [ ] Can edit own review
- [ ] Edit form pre-fills with existing data
- [ ] Changes save successfully
- [ ] Cannot edit others' reviews

### Delete Review
- [ ] Can delete own review
- [ ] Confirmation dialog appears
- [ ] Review is removed
- [ ] Average rating recalculates
- [ ] Cannot delete others' reviews

### Display Reviews
- [ ] All reviews display on recipe detail page
- [ ] Star ratings show correctly
- [ ] Comments formatted properly
- [ ] Author names shown
- [ ] Timestamps shown
- [ ] Sort options work (if implemented)
- [ ] Empty state when no reviews

### Rating Calculations
- [ ] Average rating calculates correctly
- [ ] Rating displayed on recipe cards
- [ ] Star display matches average (rounded appropriately)
- [ ] Review count is accurate
- [ ] One review per user per recipe enforced

---

## 7. Shopping List Testing

### Add to Shopping List
- [ ] "Add to Shopping List" button visible on recipe detail
- [ ] Button adds all ingredients
- [ ] Success message/toast appears
- [ ] Must be logged in to use

### Shopping List Page
- [ ] Can access shopping list page
- [ ] All added ingredients display
- [ ] Items grouped by recipe (if implemented)
- [ ] Ingredient quantities shown
- [ ] Recipe names shown

### Check Off Items
- [ ] Can check/uncheck items
- [ ] Visual indication when checked (strikethrough, gray)
- [ ] State persists after refresh

### Remove Items
- [ ] Can remove individual items
- [ ] Confirmation dialog (optional)
- [ ] Item removed from list immediately

### Clear List
- [ ] "Clear All" button works
- [ ] Confirmation dialog appears
- [ ] All items removed
- [ ] Empty state shows

### Persistence
- [ ] Shopping list persists after logout/login
- [ ] Changes sync across tabs (if applicable)
- [ ] Data saves to database correctly

---

## 8. Responsive Design Testing

### Mobile (320px - 767px)
- [ ] Header displays correctly
- [ ] Hamburger menu works
- [ ] Navigation menu toggles
- [ ] Recipe cards stack vertically
- [ ] Forms are usable
- [ ] Buttons are touch-friendly (min 44px)
- [ ] Images scale properly
- [ ] Text is readable
- [ ] No horizontal scroll
- [ ] Modals fit on screen

### Tablet (768px - 1023px)
- [ ] Layout adjusts appropriately
- [ ] Recipe grid shows 2 columns
- [ ] Navigation works
- [ ] Forms are well-spaced
- [ ] Images display well

### Desktop (1024px+)
- [ ] Full navigation visible
- [ ] Recipe grid shows 3+ columns
- [ ] Sidebar layouts work (if applicable)
- [ ] Wide images don't distort
- [ ] Content is centered/max-width
- [ ] Hover effects work

### Orientation
- [ ] Landscape orientation works on mobile
- [ ] Portrait works on tablet

---

## 9. Browser Compatibility

### Chrome
- [ ] All features work
- [ ] UI renders correctly
- [ ] No console errors

### Firefox
- [ ] All features work
- [ ] UI renders correctly
- [ ] No console errors

### Safari
- [ ] All features work
- [ ] UI renders correctly
- [ ] No console errors

### Edge
- [ ] All features work
- [ ] UI renders correctly
- [ ] No console errors

---

## 10. Performance Testing

### Page Load
- [ ] Home page loads in < 3 seconds
- [ ] Recipe list page loads quickly
- [ ] Recipe detail page loads quickly
- [ ] Images load progressively

### Image Optimization
- [ ] Images are compressed
- [ ] Lazy loading works (if implemented)
- [ ] Placeholder images show while loading

### Network Conditions
- [ ] Test on slow 3G
- [ ] Test on offline (error handling)
- [ ] Loading indicators show appropriately

### Large Data Sets
- [ ] App handles 50+ recipes
- [ ] Pagination works (if implemented)
- [ ] Search performs well with many results

---

## 11. Accessibility Testing

### Keyboard Navigation
- [ ] Can tab through all interactive elements
- [ ] Tab order is logical
- [ ] Focus indicators are visible
- [ ] Can submit forms with Enter
- [ ] Can close modals with Escape

### Semantic HTML
- [ ] Proper heading hierarchy (h1, h2, h3)
- [ ] Form labels are associated with inputs
- [ ] Buttons use <button> element
- [ ] Links use <a> element

### ARIA Labels
- [ ] Icon buttons have aria-labels
- [ ] Images have alt text
- [ ] Form errors are announced
- [ ] Loading states announced

### Color Contrast
- [ ] Text has sufficient contrast
- [ ] Links are distinguishable
- [ ] Error messages are visible

---

## 12. Error Handling Testing

### Network Errors
- [ ] Offline error message shows
- [ ] Failed requests show error toast
- [ ] Retry mechanism works (if implemented)

### Validation Errors
- [ ] Form errors display clearly
- [ ] Field-specific errors shown
- [ ] Error messages are helpful

### 404 Errors
- [ ] Invalid recipe ID shows 404/error
- [ ] Invalid routes show 404 page
- [ ] Can navigate back from error

### Permission Errors
- [ ] Editing others' recipes shows error
- [ ] Unauthorized actions blocked
- [ ] Error messages are user-friendly

---

## 13. User Experience Testing

### Loading States
- [ ] Spinners show during data fetch
- [ ] Skeleton loaders work (if implemented)
- [ ] Button loading states work

### Empty States
- [ ] No recipes message is helpful
- [ ] No favorites shows CTA
- [ ] Empty shopping list has message
- [ ] No reviews yet message shows

### Success Feedback
- [ ] Toast notifications appear
- [ ] Success messages are clear
- [ ] Toasts auto-dismiss

### Confirmation Dialogs
- [ ] Delete confirmations work
- [ ] Clear list confirmations work
- [ ] Cancel buttons work

---

## Bugs Found

### Critical Bugs
*(Bugs that prevent core functionality)*

1.

### Major Bugs
*(Bugs that significantly impact user experience)*

1.

### Minor Bugs
*(Small issues, cosmetic problems)*

1.

### Enhancements Discovered
*(Nice-to-have improvements)*

1.

---

## Testing Summary

**Date Completed:** _____________
**Total Tests:** 200+
**Tests Passed:** _____________
**Tests Failed:** _____________
**Bugs Fixed:** _____________
**Status:** [ ] Ready for Deployment / [ ] Needs More Work

---

## Notes

*(Add any additional observations, concerns, or recommendations)*

