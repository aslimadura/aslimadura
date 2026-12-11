import React from 'react';
import { RefreshCw, ShieldAlert } from 'lucide-react';

interface AppErrorBoundaryState {
  hasError: boolean;
}

export class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  AppErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(): void {
    // Keep runtime resilient without leaking internal traces in UI
  }

  private handleReload = () => {
    this.setState({ hasError: false });
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[100dvh] w-full flex items-center justify-center bg-[#F9FCFA] p-6 text-[#13221B]">
          <div className="max-w-sm w-full rounded-3xl bg-white border border-slate-200 p-6 text-center shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#E8F5EE] text-[#113628] flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6 text-[#2E8B57]" />
            </div>
            <div>
              <h1 className="text-base font-extrabold text-[#113628]">
                Terjadi Gangguan Tampilan
              </h1>
              <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                Aplikasi tetap aman dan data keranjang Anda tersimpan. Ketuk
                tombol di bawah untuk memuat ulang halaman.
              </p>
            </div>
            <button
              type="button"
              onClick={this.handleReload}
              className="w-full min-h-[44px] rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-[#5CC489]" />
              <span>Muat Ulang Asli Madura</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
