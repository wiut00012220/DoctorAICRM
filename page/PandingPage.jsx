function PendingPage() {
  return (
    <div className="h-screen flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-8 text-center">
        <h1 className="text-2xl font-bold mb-3">Waiting for approval</h1>
        <p className="text-gray-500">
          Your account is under admin review. Please wait.
        </p>
      </div>
    </div>
  );
}

export default PendingPage;
