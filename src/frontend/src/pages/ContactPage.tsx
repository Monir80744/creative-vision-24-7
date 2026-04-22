import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: ContactForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export function ContactPage() {
  const [form, setForm] = useState<ContactForm>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);

  const handleChange =
    (field: keyof ContactForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("অনুগ্রহ করে সকল প্রয়োজনীয় তথ্য পূরণ করুন।");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    toast.success("আপনার বার্তা সফলভাবে পাঠানো হয়েছে। আমরা শীঘ্রই যোগাযোগ করব।");
    setForm(INITIAL_FORM);
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="h-0.5 w-8 red-accent-bar" />
          <h1 className="text-foreground font-display font-bold text-2xl font-bengali">
            যোগাযোগ করুন
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact info */}
          <div className="lg:col-span-1 space-y-4">
            {/* Address */}
            <div className="bg-card border border-border rounded-sm p-5">
              <h2 className="text-foreground font-bold text-sm uppercase tracking-wide font-body border-b border-[#cc0000] pb-2 mb-4">
                অফিস ঠিকানা
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-sm bg-[#cc0000]/10 border border-[#cc0000]/30 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={14} className="text-[#cc0000]" />
                  </div>
                  <div>
                    <p className="text-foreground text-sm font-bengali font-medium mb-0.5">
                      ঢাকা অফিস
                    </p>
                    <p className="text-muted-foreground text-sm font-bengali">
                      ৪৫ মিডিয়া হাউস, তেজগাঁও শিল্প এলাকা, ঢাকা-১২০৮
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-sm bg-[#cc0000]/10 border border-[#cc0000]/30 flex items-center justify-center shrink-0">
                    <Phone size={14} className="text-[#cc0000]" />
                  </div>
                  <div>
                    <p className="text-foreground text-sm font-body font-medium">
                      +880 2-9876543
                    </p>
                    <p className="text-muted-foreground text-xs font-body">
                      +880 1700-123456
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-sm bg-[#cc0000]/10 border border-[#cc0000]/30 flex items-center justify-center shrink-0">
                    <Mail size={14} className="text-[#cc0000]" />
                  </div>
                  <div>
                    <p className="text-foreground text-sm font-body font-medium">
                      news@creativevision247.com
                    </p>
                    <p className="text-muted-foreground text-xs font-body">
                      info@creativevision247.com
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-sm bg-[#cc0000]/10 border border-[#cc0000]/30 flex items-center justify-center shrink-0">
                    <Clock size={14} className="text-[#cc0000]" />
                  </div>
                  <div>
                    <p className="text-foreground text-sm font-bengali font-medium">
                      অফিস সময়
                    </p>
                    <p className="text-muted-foreground text-xs font-bengali">
                      সকাল ৯টা - রাত ৯টা (প্রতিদিন)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Newsroom contacts */}
            <div className="bg-card border border-border rounded-sm p-5">
              <h2 className="text-foreground font-bold text-sm uppercase tracking-wide font-body border-b border-[#cc0000] pb-2 mb-4">
                নিউজরুম যোগাযোগ
              </h2>
              <div className="space-y-3">
                {[
                  { dept: "সংবাদ বিভাগ", email: "news@creativevision247.com" },
                  { dept: "বিজ্ঞাপন বিভাগ", email: "ads@creativevision247.com" },
                  { dept: "ওয়েবসাইট", email: "web@creativevision247.com" },
                ].map((item) => (
                  <div
                    key={item.dept}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted-foreground font-bengali">
                      {item.dept}
                    </span>
                    <span className="text-[#cc0000] font-body text-xs">
                      {item.email}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-sm overflow-hidden">
              <div className="h-1 red-accent-bar" />
              <div className="p-6">
                <h2 className="text-foreground font-bold text-lg font-bengali mb-6">
                  বার্তা পাঠান
                </h2>
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  data-ocid="contact.form"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="name"
                        className="text-foreground text-sm font-bengali"
                      >
                        আপনার নাম <span className="text-[#cc0000]">*</span>
                      </Label>
                      <Input
                        id="name"
                        value={form.name}
                        onChange={handleChange("name")}
                        placeholder="আপনার পূর্ণ নাম লিখুন"
                        className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-[#cc0000] font-bengali"
                        data-ocid="contact.name_input"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="email"
                        className="text-foreground text-sm font-bengali"
                      >
                        ইমেইল <span className="text-[#cc0000]">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange("email")}
                        placeholder="example@email.com"
                        className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-[#cc0000] font-body"
                        data-ocid="contact.email_input"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="phone"
                        className="text-foreground text-sm font-bengali"
                      >
                        ফোন নম্বর
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange("phone")}
                        placeholder="+880 XXXX-XXXXXX"
                        className="bg-background border-border text-foreground placeholder:text-muted-foreground font-body"
                        data-ocid="contact.phone_input"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="subject"
                        className="text-foreground text-sm font-bengali"
                      >
                        বিষয়
                      </Label>
                      <Input
                        id="subject"
                        value={form.subject}
                        onChange={handleChange("subject")}
                        placeholder="বার্তার বিষয় লিখুন"
                        className="bg-background border-border text-foreground placeholder:text-muted-foreground font-bengali"
                        data-ocid="contact.subject_input"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="message"
                      className="text-foreground text-sm font-bengali"
                    >
                      বার্তা <span className="text-[#cc0000]">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      value={form.message}
                      onChange={handleChange("message")}
                      placeholder="আপনার বার্তা এখানে লিখুন..."
                      rows={6}
                      className="bg-background border-border text-foreground placeholder:text-muted-foreground resize-none font-bengali focus:border-[#cc0000]"
                      data-ocid="contact.message_textarea"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="bg-[#cc0000] hover:bg-red-700 text-white font-bengali font-bold px-6 py-2 rounded-sm flex items-center gap-2 transition-colors"
                    data-ocid="contact.submit_button"
                  >
                    {submitting ? (
                      <span
                        className="flex items-center gap-2"
                        data-ocid="contact.loading_state"
                      >
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        পাঠানো হচ্ছে...
                      </span>
                    ) : (
                      <>
                        <Send size={15} />
                        বার্তা পাঠান
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
