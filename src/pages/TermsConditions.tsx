export default function TermsConditions() {
  return (
    <div className="pt-10 pb-24 sm:pt-16 sm:pb-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8 text-center">Terms & Conditions</h1>
        <div className="prose prose-lg dark:prose-invert mx-auto">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <h2>Introduction</h2>
          <p>
            Welcome to Mitticool. These terms and conditions outline the rules and regulations for the use of our website and services. By accessing this website we assume you accept these terms and conditions.
          </p>
          <h2>License</h2>
          <p>
            Unless otherwise stated, Mitticool and/or its licensors own the intellectual property rights for all material on the site. All intellectual property rights are reserved.
          </p>
          <h2>User Comments</h2>
          <p>
            Certain parts of this website offer the opportunity for users to post and exchange opinions, information, material and data ('Comments'). Mitticool does not screen, edit, publish or review Comments prior to their appearance on the website.
          </p>
        </div>
      </div>
    </div>
  );
}
