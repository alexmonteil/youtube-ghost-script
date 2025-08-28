# Delete All YouTube Comments

This guide explains how to delete your entire YouTube comment history using a simple JavaScript script.

---

### ⚠️ **Disclaimer**

Use this script at your own risk. This process is irreversible.

---

### **Instructions**

1.  **Navigate to your comment history page:**

    Open the following URL in a desktop browser:
    `https://www.youtube.com/feed/history/comment_history`

2.  **Scroll to the bottom:**

    Continue scrolling to the very end of the page to load your entire comment history. This is a crucial step to ensure the script can find all your comments.

3.  **Open the JavaScript Console:**

    Press `F12` on your keyboard to open the developer tools, then select the "Console" tab.

4.  **Run the Script:**

    Paste the `deleteAll()` function code into the console and press Enter. Then, call the function with a delay in milliseconds. A delay of 1000ms (1 second) is recommended.

    ```javascript
    await deleteAll(1000);
    ```

5.  **Keep the tab open:**

    Keep the browser tab open and active. The script will run in the background, deleting comments one by one. You will see "Deleting now" notifications appear on the screen. It is recommended to use a program like **Caffeine** or **Amphetamine** to keep your computer from going to sleep during this process.

6.  **Repeat as needed:**

    Once the "Deleting now" notifications stop appearing, open a new tab to the same comment history page. You may need to repeat these steps several times to fully clear your history, as YouTube loads comments in chunks.
