import { LessonCard, QuizCard } from '@/components/content/lesson-card'
import { SectionHeading } from '@/components/content/section-heading'
import { TrackCard } from '@/components/content/track-card'
import { RecentActivity } from '@/components/dashboard/recent-activity'
import { WelcomeBanner } from '@/components/dashboard/welcome-banner'
import {
  DEFAULT_TRACK_ID,
  getLessonsForTrack,
  getQuizzesForTrack,
  isTrackAvailable,
  routes,
  tracks,
} from '@/lib/content'

export default function HomePage() {
  const featuredLessons = getLessonsForTrack(DEFAULT_TRACK_ID).filter(
    (lesson, index, all) => all.findIndex((l) => l.levelId === lesson.levelId) === index,
  )
  const featuredQuizzes = getQuizzesForTrack(DEFAULT_TRACK_ID).slice(0, 4)
  const orderedTracks = [...tracks].sort(
    (a, b) => Number(isTrackAvailable(b)) - Number(isTrackAvailable(a)),
  )

  return (
    <div className="flex flex-col gap-10">
      <WelcomeBanner />

      <section aria-labelledby="featured-lessons" className="flex flex-col gap-4">
        <SectionHeading
          id="featured-lessons"
          title="Featured Chemistry lessons"
          description="One starter lesson from each level, Senior 1 to Senior 4."
          href={routes.track(DEFAULT_TRACK_ID)}
          linkLabel="Full syllabus"
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {featuredLessons.map((lesson) => (
            <LessonCard key={lesson.slug} lesson={lesson} />
          ))}
        </div>
      </section>

      <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
        <section aria-labelledby="quick-quizzes" className="flex flex-col gap-4">
          <SectionHeading
            id="quick-quizzes"
            title="Quick quizzes"
            description="Test yourself with instant feedback and explanations."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {featuredQuizzes.map((quiz) => (
              <QuizCard key={quiz.id} quiz={quiz} />
            ))}
          </div>
        </section>

        <section aria-labelledby="recent-activity" className="flex flex-col gap-4">
          <SectionHeading id="recent-activity" title="Recent activity" href={routes.progress()} linkLabel="Progress" />
          <RecentActivity />
        </section>
      </div>

      <section aria-labelledby="subjects" className="flex flex-col gap-4">
        <SectionHeading
          id="subjects"
          title="Subjects and tracks"
          description="Chemistry is live. More subjects and global tracks are on the way."
          href={routes.explore()}
          linkLabel="Explore all"
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {orderedTracks.slice(0, 9).map((track) => (
            <TrackCard key={track.id} track={track} featured={track.id === DEFAULT_TRACK_ID} />
          ))}
        </div>
      </section>
    </div>
  )
}
