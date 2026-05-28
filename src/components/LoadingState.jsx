function LoadingState() {
  return (
    <div className="loading-overlay">
      <div className="text-center">
        <div className="spinner-border text-info mb-3" role="status" />
        <div>Memuat data championship...</div>
      </div>
    </div>
  );
}

export default LoadingState;
