import { useState } from 'react';
import { Eye, EyeOff, KeyRound } from 'lucide-react';

function PasswordField({ label, error, required, ...inputProps }) {
    const [isVisible, setIsVisible] = useState(false);
    const ToggleIcon = isVisible ? EyeOff : Eye;

    return (
        <label className="block">
            <span className="text-sm text-muted">
                {label}
                {required && '*'}
            </span>

            <div
                className={`mt-1 flex items-center gap-3 rounded-lg border bg-white px-3 py-2.5 focus-within:border-primary ${error ? 'border-danger' : 'border-line-strong'
                    }`}
            >
                <KeyRound className="h-5 w-5 text-ink" strokeWidth={1.5} />
                <input
                    type={isVisible ? 'text' : 'password'}
                    className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
                    required={required}
                    {...inputProps}
                />
                <button
                    type="button"
                    onClick={() => setIsVisible(!isVisible)}
                    aria-label={isVisible ? 'Hide password' : 'Show password'}
                    className="text-ink transition-colors hover:text-primary"
                >
                    <ToggleIcon className="h-5 w-5" strokeWidth={1.5} />
                </button>
            </div>

            {error && <p className="mt-1 text-xs text-danger">{error}</p>}
        </label>
    );
}

export default PasswordField;