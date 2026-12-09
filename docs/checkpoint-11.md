# Checkpoint 11 — Step-by-step Queues

December 9, 2026. One focused lesson conversion, reusing the Stacks lesson-player shell and existing Cloud Courier engine frames. No new dependencies.

Queues now has 19 screens: welcome, three predict/experiment/discover chapters, two challenge questions, six individual quiz questions, and results. Experiments cover FIFO dispatch, enqueue at the back, Peek, and empty-queue underflow. Continue gates each activity; incorrect mission choices leave the frame unchanged. Notes and the free-play sandbox remain separate views.

The shared shell and question component were extracted from Stacks. Queue checkpoint records use `queue-flow-v1`, eight mastery flags, and result step 18. Stacks retains `stack-flow-v1`, seven flags, and result step 17. Trusted progress specs validate the correct discriminator per lesson, preserving old Stacks records and rejecting cross-lesson checkpoints. Existing score IDs and reset behavior remain unchanged.

Validation: lint, TypeScript, 159 tests across twelve files, and production build passed. New tests cover all Queue screens, correct-question flags, checkpoint round trips, score preservation, invalid records, and isolation from Stacks.

Browser verification completed all three experiments, both challenges, and six quiz questions. It checked incorrect-action gating, Notes round-trip after experiment completion, mid-quiz reload, final 8/8 results, and the progress dashboard (Quiz 6/6, Challenge 2/2, lab complete). Stacks still resumed at its saved step 4 of 18. The Queue sandbox accepted a Beacon enqueue and returned to the original checkpoint. Mobile at 390×844 had matching document/viewport width and height, with navigation visible. Motion-off disabled screen transitions. No captured console warnings/errors.

Preview: `queue-flow-preview.jpg`. The remaining six lessons keep their long-form pages. No commit, push, or deployment performed for this checkpoint.
