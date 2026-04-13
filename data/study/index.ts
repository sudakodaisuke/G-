import { StudyContent } from '@/types';
import { topic01Content } from './topic-01-what-is-ai';
import { topic02Content } from './topic-02-ai-history';
import { topic03Content } from './topic-03-ai-problems';
import { topic04Content } from './topic-04-ml-basics';
import { topic05Content } from './topic-05-dl-basics';
import { topic06Content } from './topic-06-dl-methods';
import { topic07Content } from './topic-07-dl-applications';
import { topic08Content } from './topic-08-math-stats';
import { topic09Content } from './topic-09-ai-ethics';
import { topic10Content } from './topic-10-ai-implementation';

export const STUDY_CONTENT_MAP: Record<string, StudyContent> = {
  'topic-01': topic01Content,
  'topic-02': topic02Content,
  'topic-03': topic03Content,
  'topic-04': topic04Content,
  'topic-05': topic05Content,
  'topic-06': topic06Content,
  'topic-07': topic07Content,
  'topic-08': topic08Content,
  'topic-09': topic09Content,
  'topic-10': topic10Content,
};
