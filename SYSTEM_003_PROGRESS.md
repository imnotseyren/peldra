# SYSTEM 003 — QUIZZES

## Implementation status

Initial System 003 implementation has been added to the PELDRA demo.

### Quiz modes
1. Standard Quiz
2. Flashcard Mode
3. Timed Challenge
4. Identification Mode
5. Matching Mode
6. True or False
7. Mixed Assessment
8. Practice Mode
9. Exam Simulation
10. Survival Mode
11. Speed Round
12. Mastery Mode
13. Randomized Quiz
14. Review Mistakes

### Shared options
- Select preferred question formats: multiple choice, select-all-that-apply, identification, true/false, and matching.
- Choose a question count.
- Choose a time limit for timed experiences.
- Toggle explanations on or off.
- When explanations are enabled, choose immediate feedback or a review at the end.

### Integrations
- System 002 document-created quizzes remain displayed in the System 003 document quiz library.
- Completed attempts are added to the temporary System 004 progress data.
- All System 003 attempts and settings remain in JavaScript memory only. Refreshing or leaving the page clears them.
- No AI quiz generation is included.

### Demo content and limitations
- The current quiz bank is a small built-in demonstration bank, not the complete System 001 catalog question bank.
- Quiz creation and editing inside System 003 are not included in this initial implementation.
- Mastery Mode repeats missed questions; Review Mistakes uses missed questions from the most recent attempt.
- This is a prototype, not a production exam or assessment service.

### Development rule
No tests or runtime checks have been run. Testing is deferred until all planned PELDRA systems are implemented and integrated.
