# Update the board

Each person has a `.yaml` file and a photo in `src/content/board`.

1. Delete both files of those who left.
2. Prepare a square photo for each new person:

   ```sh
   npm run photo -- ~/Downloads/photo.jpg src/content/board/first-last.jpg
   ```

3. Create `first-last.yaml`:

   ```yaml
   name: First Last
   order: 1            # position on the page
   role: { pt: Presidência, en: President }
   description:
     pt: Uma frase sobre o que a pessoa faz.
     en: One sentence about what the person does.
   photo: ./first-last.jpg
   linkedin: https://www.linkedin.com/in/user/   # optional
   ```

4. Update `boardTerm` in `src/data/site.yaml`.

Ask for permission before publishing a photo or a profile.
