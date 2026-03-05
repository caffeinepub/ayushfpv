import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Phone, Mail, MapPin } from 'lucide-react';
import { useSubmitRequest } from '../hooks/useQueries';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface FormData {
    name: string;
    email: string;
    phone: string;
    service: string;
    message: string;
}

const initialForm: FormData = {
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
};

export default function ContactSection() {
    const [form, setForm] = useState<FormData>(initialForm);
    const [errors, setErrors] = useState<Partial<FormData>>({});
    const [submitted, setSubmitted] = useState(false);

    const submitRequest = useSubmitRequest();

    const validate = (): boolean => {
        const newErrors: Partial<FormData> = {};
        if (!form.name.trim()) newErrors.name = 'Name is required';
        if (!form.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = 'Enter a valid email address';
        }
        if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
        if (!form.service) newErrors.service = 'Please select a service';
        if (!form.message.trim()) newErrors.message = 'Message is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        try {
            await submitRequest.mutateAsync({
                name: form.name,
                email: form.email,
                service: form.service,
                message: form.message,
                phoneNumber: form.phone,
            });
            setSubmitted(true);
            setForm(initialForm);
            setErrors({});
        } catch {
            // error handled by mutation state
        }
    };

    const handleChange = (field: keyof FormData, value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    };

    return (
        <section id="contact" className="py-24 md:py-32 bg-brand-dark relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-dark-border to-transparent" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-orange/5 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mb-12 md:mb-16 text-center">
                    <div className="flex items-center justify-center gap-4 mb-4">
                        <div className="h-px w-12 bg-brand-orange" />
                        <span className="font-heading text-xs tracking-[0.25em] uppercase text-brand-orange">
                            Get In Touch
                        </span>
                        <div className="h-px w-12 bg-brand-orange" />
                    </div>
                    <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-foreground">
                        BOOK A <span className="text-brand-orange">SHOOT</span>
                    </h2>
                    <p className="mt-4 text-brand-dark-muted max-w-xl mx-auto leading-relaxed">
                        Ready to capture your story from above? Fill out the form and I'll get back to you within 24 hours.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
                    {/* Contact Info */}
                    <div className="lg:col-span-2 space-y-8">
                        <div>
                            <h3 className="font-display text-2xl text-foreground mb-6 tracking-wide">
                                LET'S CREATE SOMETHING <span className="text-brand-orange">AMAZING</span>
                            </h3>
                            <p className="text-brand-dark-muted leading-relaxed text-sm">
                                Whether you're planning a wedding, launching a product, or selling a property — I'm here to bring your vision to life with stunning aerial cinematography.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {[
                                { icon: Phone, label: 'Phone', value: '+91 XXXXX XXXXX' },
                                { icon: Mail, label: 'Email', value: 'ayush@ayushfpv.com' },
                                { icon: MapPin, label: 'Based In', value: 'India (Pan-India Service)' },
                            ].map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div key={item.label} className="flex items-center gap-4">
                                        <div className="p-3 bg-brand-orange/10 border border-brand-orange/20 rounded-sm flex-shrink-0">
                                            <Icon size={18} className="text-brand-orange" />
                                        </div>
                                        <div>
                                            <p className="font-heading text-xs tracking-widest uppercase text-brand-dark-muted">{item.label}</p>
                                            <p className="text-foreground text-sm font-medium">{item.value}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Decorative drone image */}
                        <div className="hidden lg:flex items-center justify-center pt-4">
                            <img
                                src="/assets/generated/drone-logo.dim_256x256.png"
                                alt="AyushFPV Drone"
                                className="w-32 h-32 object-contain opacity-30"
                            />
                        </div>
                    </div>

                    {/* Form */}
                    <div className="lg:col-span-3">
                        {submitted ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-16 bg-brand-dark-card border border-brand-orange/30 rounded-sm">
                                <div className="w-16 h-16 rounded-full bg-brand-orange/10 border border-brand-orange/30 flex items-center justify-center mb-6">
                                    <CheckCircle size={32} className="text-brand-orange" />
                                </div>
                                <h3 className="font-display text-3xl text-foreground mb-3 tracking-wide">
                                    MESSAGE <span className="text-brand-orange">SENT!</span>
                                </h3>
                                <p className="text-brand-dark-muted max-w-sm leading-relaxed mb-8">
                                    Thanks for reaching out! I'll review your request and get back to you within 24 hours.
                                </p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="px-6 py-3 border border-brand-orange/50 text-brand-orange font-heading text-sm tracking-widest uppercase rounded-sm hover:bg-brand-orange hover:text-brand-dark transition-all duration-200"
                                >
                                    Send Another
                                </button>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className="bg-brand-dark-card border border-brand-dark-border rounded-sm p-6 md:p-8 space-y-5"
                            >
                                {/* Error from mutation */}
                                {submitRequest.isError && (
                                    <div className="flex items-center gap-3 p-4 bg-destructive/10 border border-destructive/30 rounded-sm">
                                        <AlertCircle size={16} className="text-destructive flex-shrink-0" />
                                        <p className="text-destructive text-sm">Something went wrong. Please try again.</p>
                                    </div>
                                )}

                                {/* Name & Email */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div className="space-y-1.5">
                                        <Label htmlFor="name" className="font-heading text-xs tracking-widest uppercase text-brand-dark-muted">
                                            Full Name <span className="text-brand-orange">*</span>
                                        </Label>
                                        <Input
                                            id="name"
                                            value={form.name}
                                            onChange={(e) => handleChange('name', e.target.value)}
                                            placeholder="Your full name"
                                            className="bg-brand-dark border-brand-dark-border text-foreground placeholder:text-brand-dark-muted/50 focus:border-brand-orange focus:ring-brand-orange/20 rounded-sm"
                                        />
                                        {errors.name && (
                                            <p className="text-destructive text-xs">{errors.name}</p>
                                        )}
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label htmlFor="email" className="font-heading text-xs tracking-widest uppercase text-brand-dark-muted">
                                            Email Address <span className="text-brand-orange">*</span>
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={form.email}
                                            onChange={(e) => handleChange('email', e.target.value)}
                                            placeholder="your@email.com"
                                            className="bg-brand-dark border-brand-dark-border text-foreground placeholder:text-brand-dark-muted/50 focus:border-brand-orange focus:ring-brand-orange/20 rounded-sm"
                                        />
                                        {errors.email && (
                                            <p className="text-destructive text-xs">{errors.email}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Phone & Service */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div className="space-y-1.5">
                                        <Label htmlFor="phone" className="font-heading text-xs tracking-widest uppercase text-brand-dark-muted">
                                            Phone Number <span className="text-brand-orange">*</span>
                                        </Label>
                                        <Input
                                            id="phone"
                                            type="tel"
                                            value={form.phone}
                                            onChange={(e) => handleChange('phone', e.target.value)}
                                            placeholder="+91 XXXXX XXXXX"
                                            className="bg-brand-dark border-brand-dark-border text-foreground placeholder:text-brand-dark-muted/50 focus:border-brand-orange focus:ring-brand-orange/20 rounded-sm"
                                        />
                                        {errors.phone && (
                                            <p className="text-destructive text-xs">{errors.phone}</p>
                                        )}
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="font-heading text-xs tracking-widest uppercase text-brand-dark-muted">
                                            Service Type <span className="text-brand-orange">*</span>
                                        </Label>
                                        <Select
                                            value={form.service}
                                            onValueChange={(val) => handleChange('service', val)}
                                        >
                                            <SelectTrigger className="bg-brand-dark border-brand-dark-border text-foreground focus:border-brand-orange focus:ring-brand-orange/20 rounded-sm data-[placeholder]:text-brand-dark-muted/50">
                                                <SelectValue placeholder="Select a service" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-brand-dark-card border-brand-dark-border text-foreground">
                                                <SelectItem value="Wedding" className="focus:bg-brand-orange/10 focus:text-brand-orange">
                                                    Wedding Videography
                                                </SelectItem>
                                                <SelectItem value="Commercial" className="focus:bg-brand-orange/10 focus:text-brand-orange">
                                                    Commercial Videography
                                                </SelectItem>
                                                <SelectItem value="Real Estate" className="focus:bg-brand-orange/10 focus:text-brand-orange">
                                                    Real Estate Aerial
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {errors.service && (
                                            <p className="text-destructive text-xs">{errors.service}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Message */}
                                <div className="space-y-1.5">
                                    <Label htmlFor="message" className="font-heading text-xs tracking-widest uppercase text-brand-dark-muted">
                                        Your Message <span className="text-brand-orange">*</span>
                                    </Label>
                                    <Textarea
                                        id="message"
                                        value={form.message}
                                        onChange={(e) => handleChange('message', e.target.value)}
                                        placeholder="Tell me about your project — date, location, vision..."
                                        rows={5}
                                        className="bg-brand-dark border-brand-dark-border text-foreground placeholder:text-brand-dark-muted/50 focus:border-brand-orange focus:ring-brand-orange/20 rounded-sm resize-none"
                                    />
                                    {errors.message && (
                                        <p className="text-destructive text-xs">{errors.message}</p>
                                    )}
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={submitRequest.isPending}
                                    className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-brand-orange text-brand-dark font-heading font-bold text-sm tracking-[0.15em] uppercase rounded-sm hover:bg-brand-orange-light transition-all duration-200 shadow-orange-glow disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {submitRequest.isPending ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-brand-dark/30 border-t-brand-dark rounded-full animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={16} />
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
