function ShowHideText() {
  const showText = true; // boolean variable

  return (
    <div>
      {showText && <h2>Hello, World!</h2>}
    </div>
  );
}

export default ShowHideText;
