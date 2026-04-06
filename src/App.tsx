import { HorizontalStory } from './components/HorizontalStory'
import { StoryTimeline } from './components/StoryTimeline'
import { StoryRootProvider } from './context/StoryRootContext'
import { StoryContent } from './StoryContent'

export default function App() {
  return (
    <StoryRootProvider>
      <StoryTimeline />
      <div className="isolate bg-zinc-950">
        <HorizontalStory>
          <StoryContent />
        </HorizontalStory>
      </div>
    </StoryRootProvider>
  )
}
