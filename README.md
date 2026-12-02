# ToDOM

### 🔗 Live site: **[rickrieger.github.io/todom](https://rickrieger.github.io/todom/)**

A to-do list app from the **Code Immersives** bootcamp in New York City (**March–April 2021**). It was forked from the instructor's repo. Add a task with a category and a priority, check tasks off, edit or delete them. A header shows the percentage complete, and checking a task off shows a random bit of encouragement. The instructor's original instructions are kept unchanged under [Original assignment](#original-assignment-from-the-instructor) below.

Beyond the assignment, I added the category and priority fields, the percentage complete, and the encouragement messages. I also did two of the stretch goals: toggling a task complete (with a strikethrough) and styling it with Bootstrap.

## What it practices

**The array is the truth; the page is drawn from it.** All the tasks live in one array in [`tasks.js`](tasks.js). Every change follows the same three steps: change the array, clear the list on the page, and draw it again from the array:

```js
function deleteTask(index) {
  tasks.splice(index, 1);   // 1. change the data
  renderTasks();            // 2 and 3. clear the list and redraw it from the data
}
```

That way the page can never disagree with the data. It's the same idea frameworks like React are built on.

**Building elements in JavaScript.** Each row is put together from `createElement` calls: a checkbox, the text, a priority badge, the category, and edit and delete buttons. Each button gets its listener while the row is built, with the task's index passed in, so the code always knows which task was clicked.

**Forms.** The inputs are wrapped in a `<form>`, so the Add button **and** pressing Enter both fire one `submit` event. `event.preventDefault()` stops the browser's old behavior of reloading the page on submit.

## Run it

It's a static page, so there's nothing to install: open `index.html` in a browser. It's published with **GitHub Pages** from the `master` branch. [`backend.js`](backend.js) holds the instructor's helper functions from the starter. The page doesn't load it.

## Cleanup log

### 2026-12-02

My commits ran from "I'm at a happy place" on April 4 to "orgonized code a bit" on April 5. Adding, checking off and deleting tasks worked for the six sample tasks. Testing it again turned up a few bugs.

**1. Two wording fixes**

*Why:* one of the sample tasks was a joke about firing the instructor, by first name. It's now "Update my resume". A variable named `arrayOfPositiveCrap` is now `positiveMessages`.

**2. The list was empty when the page opened**

*Why:* nothing drew the list when the page loaded. The six sample tasks and the percentage appeared only after you added a task, so a first-time visitor saw an empty app. It's now drawn once at startup.

**3. With 11 or more tasks, clicks changed the wrong task**

*Why:* each checkbox and trash icon had an id like `complete10`, and the code read only its **last character** as the task's number. So checking task 10 marked task **0** complete, and deleting task 11 deleted task **1**.

```js
const index = id.charAt(id.length - 1);   // "complete10" → "0"
```

That fix read the whole number at the end of the id. The tidy-up below then removed the need to read ids at all: each button is given its task's index when it's built.

**4. Tidied `main.js`**

*Why:* the list was redrawn from several places in slightly different ways. Deleting drew the whole list twice: once **without** clearing it first, so for a moment every task appeared twice. Now one `renderTasks()` does all the drawing, and `addTask`, `setComplete` and `deleteTask` each change the array and call it. I also removed the `console.log`s, a block of unused commented-out functions, and a listener that only logged "edit".

To check the tidy-up changed nothing, I ran the old and new code through the same **150 add / check / delete steps** with seeded random numbers, up to 28 tasks. The page was identical after every step.

**5. Finished features and small fixes**

*Why:* a few things were half-done.

- **Enter adds a task, and blank tasks are ignored.** The Add button was the only way to add a task, and it added an empty row if the task box was blank. The form fixes both.
- **Priority and category show on each task.** They were collected and saved but never shown. Each task now has a colored priority badge (high red, medium yellow, low gray) and its category.
- **The edit button works.** The edit icon only logged "edit" to the browser console. Clicking it now turns the task into a text box: Enter or clicking away saves, and Escape cancels.
- **The keyboard can reach everything.** Edit and delete were plain icons, so Tab couldn't reach them and screen readers had nothing to say. They're labeled buttons now ("Delete: Study algorithms"), and each checkbox is labeled too.
- **Small polish:** "Percentage complete:50%" got its missing space, and the add button says "Add" instead of "input". I removed duplicate font links, an unused font, the unused Bootstrap JavaScript and a stray `</div>`. The script and stylesheet links have a version tag, so returning visitors don't get old files from their browser's cache.

I checked it at 375px wide (no sideways scroll) and on desktop.

**6. Updated the live site and added this README**

*Why:* the page was already on GitHub Pages, so the live site now shows these changes.

---

## Original assignment (from the instructor)

### ToDOM

Instructions in `main.js` as inline code to document your functions with.

### Stretch Goals

* Make it so that when a todo item is clicked, its completness is toggled. This should both set the todo item's `'complete'` to `true` in the global todos array as well as toggle a strikethrough style on the todo element on the DOM.
* [Bootstrap it up!](https://getbootstrap.com/) There are many elements that could be given the bootstrap treatment, whether it's the todo `li`, or the heading, or the input form and buttons. Alternately, pretty it up with [Semantic UI](https://semantic-ui.com/) or [Materialize](https://materializecss.com/) or the component system of your choice.
* Filter your todos! Add a button to the DOM for Delete Completed, and wire up a click event listener for it that filters the `todos` array by whether the item is complete or not. Reassign the `todos` array (you may need to change it to be `let`-declared) to hold that filtered array, and you've got it!
* Filter your todos NON-DESTRUCTIVELY. That means that there should be a button (in addition to the previous stretch goal's button?) called "Show Only Incomplete" that, rather than _delete_ the items, simply makes a NEW filtered array and displays only that one. Make sure you can still add new todos and have them display. You may also want another button for Show All Todos, when you can go back to displaying your larger set of data. This one's tricky, for sure, but if you walk through the logic (a flow-chart can DEFINITELY help here!) you can get it.
