alter table public.quiz_attempts
  drop constraint quiz_attempts_activity_check,
  add constraint quiz_attempts_activity_check check (
    (mode = 'review' and total = 10 and lesson_id ~ '^review-([1-9]|1[0-2])$')
    or
    (mode in ('quiz', 'sprint', 'match', 'listen', 'sentence', 'memory') and total = 5
      and lesson_id in ('greetings', 'colors', 'classroom', 'animals', 'family', 'abilities', 'daily', 'school-subjects', 'food', 'past-holiday', 'neighborhood', 'comparatives', 'healthy-habits', 'connectors', 'environment', 'first-conditional', 'travel', 'reported-speech', 'community', 'passive', 'independent-learning', 'perfect', 'careers', 'complex-sentences'))
  );
