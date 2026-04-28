function Button({ imageBtn, label }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-16 cursor-pointer items-center justify-center rounded-md border-0 bg-white p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <img
        src={imageBtn}
        alt=""
        aria-hidden="true"
        className="size-16"
      />
    </button>
  );
}

export default Button;
