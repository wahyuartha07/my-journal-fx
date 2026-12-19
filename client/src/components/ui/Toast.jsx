function Toast({ message }) {
  if (!message) {
    return null;
  }

  return (
       <div className="fixed right-6 top-6 z-50 rounded-lg bg-ink px-4 py-3 text-sm text-white shadow-lg">
      {message}
    </div>
  );
}

export default Toast;