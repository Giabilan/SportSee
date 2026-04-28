function Greeting({ userName }) {
  return (
    <div className="flex h-[20%] w-full flex-col justify-evenly">
      <h1 className="text-5xl font-medium">
        Bonjour <span className="text-primary">{userName}</span>
      </h1>
      <p className="text-lg">
        Félicitations ! Vous avez explosé vos objectifs hier 👏
      </p>
    </div>
  );
}

export default Greeting;
