# Running the application

`npm run dev`

# Description

Upon load, this application will (pretend to) fetch a JSON configuration describing instructions for rendering a form. It will currently recognize and render:

  - text inputs
  - date inputs
  - money inputs

onBlur, the form will run some basic validations as well as any validations described by the configuration. If there are any errors, they will be displayed to the user. An alert will prompt the user to fix any issues and inform them that their changes have not been saved. Once all issues are fixed, changes should be saved on next blur. The application will make a placeholder API call to save fields to the browser local storage.

Upon reloading the page, the app should reload any previously saved fields.

# Future / Nice to have

- one-click clear input
- reset form
- "last saved at"
- do not save if there are no changes
- accessible / tab navigation
