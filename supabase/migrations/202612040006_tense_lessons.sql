alter table public.quiz_attempts
  drop constraint quiz_attempts_activity_check,
  add constraint quiz_attempts_activity_check check (
    (mode = 'review' and total = 10 and lesson_id ~ '^(review-([1-9]|1[0-2])|gs10-review-[1-4]|tense-review-10)$')
    or
    (mode in ('quiz', 'sprint', 'match', 'listen', 'sentence', 'memory') and total = 5
      and lesson_id in ('greetings', 'colors', 'classroom', 'animals', 'family', 'abilities', 'daily', 'school-subjects', 'food', 'past-holiday', 'neighborhood', 'comparatives', 'healthy-habits', 'connectors', 'environment', 'first-conditional', 'travel', 'reported-speech', 'community', 'passive', 'independent-learning', 'perfect', 'careers', 'complex-sentences',
        'gs10-unit-1', 'gs10-unit-2', 'gs10-unit-3', 'gs10-unit-4', 'gs10-unit-5', 'gs10-unit-6', 'gs10-unit-7', 'gs10-unit-8', 'gs10-unit-9', 'gs10-unit-10',
        'tense-present-simple', 'tense-present-continuous', 'tense-past-simple', 'tense-past-continuous', 'tense-present-perfect', 'tense-future-will', 'tense-future-going-to'))
  );
