export default function Home() {
  return (
    <main className="mx-8">
      <h1 className="text-3xl font-bold my-4">Walter&apos;s Portfolio</h1>

      <p className="my-4">Welcome to my portfolio!</p>

      <p className="my-4">
        This is my first next.js page, and the start of my portfolio project.
      </p>

      <p className="my-4">My main Ideas and objectives are:</p>

      <ol className="list-decimal list-inside mx-4 my-4">
        <li className="my-2">
          Build a modern, responsive website that showcases my skills and
          projects.
        </li>
        <li className="my-2">
          Implement a dynamic project showcase, consuming data from my github &
          gitlab repositories.
        </li>
        <li className="my-2">
          Provide metrics, analytics, and insights about my work and
          performance.
        </li>
        <li className="my-2">
          Integrate a future AI persona named &quot;Waletr&quot; to assist users
          in exploring my work, skills, and achievements.
        </li>
        <li className="my-2">
          Acquire the user&apos;s location upon accessing, translating the page
          to their native language, and providing a personalized experience.
          (default will be English, in case the user does not allow browser
          location access)
        </li>
      </ol>

      <p className="my-4">
        For now, this is just a simple page, but I will be adding more features
        and content in the future. Stay tuned!
      </p>
    </main>
  );
}
