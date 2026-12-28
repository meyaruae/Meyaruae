import React, { useState, useCallback, memo } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Calendar, CheckCircle } from 'lucide-react';
import Reveal from './Reveal';

const SERVICE_TYPE_OPTIONS = [
  // Service categories
  { value: 'applianceRepair', label: 'Appliance Repair' },
  { value: 'electricalWork', label: 'Electrical & Lighting Work' },
  { value: 'ventilationCleaning', label: 'Ventilation & Hood Cleaning' },
  { value: 'cabinetRepairs', label: 'Cabinet & Countertop Repairs' },
  // Equipment & services
  { value: 'acs', label: 'ACS' },
  { value: 'refrigerators', label: 'Refrigerators' },
  { value: 'freezers', label: 'Freezers' },
  { value: 'chillersOvens', label: 'Chillers Ovens' },
  { value: 'washingMachinesElectrical', label: 'Washing Machines Electrical' },
  { value: 'amcRestaurantKitchenLaundry', label: 'AMC For Restaurant Kitchen and Laundry Machines' },
  // Maintenance & contracts
  { value: 'plannedPreventativeMaintenance', label: 'Planned Preventative Maintenance' },
  { value: 'annualMaintenanceContracts', label: 'Annual Maintenance Contracts' },
  { value: 'kitchenEquipmentMaintenance', label: 'Kitchen Equipment Maintenance' },
  { value: 'specializedHvacServices', label: 'Specialized HVAC Services' },
  { value: 'professionalPlumbingSolutions', label: 'Professional Plumbing Solutions' }
];

const Booking: React.FC = memo(() => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    serviceType: '',
    preferredDate: '',
    preferredTime: '',
    additionalNotes: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setSubmitError(null);
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    const requiredFields = ['fullName', 'email', 'phone', 'serviceType', 'preferredDate', 'preferredTime'];
    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]);

    if (missingFields.length > 0) {
      setSubmitError('Please fill in all required fields.');
      return;
    }

    const scriptUrl = process.env.REACT_APP_GOOGLE_SCRIPT_URL;
    if (!scriptUrl) {
      setSubmitError('Form submission is not configured. Please set REACT_APP_GOOGLE_SCRIPT_URL.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Use form-urlencoded so the request is sent without CORS preflight (Apps Script doesn't send CORS headers)
      const body = new URLSearchParams(
        Object.entries(formData).reduce((acc, [k, v]) => ({ ...acc, [k]: v ?? '' }), {} as Record<string, string>)
      ).toString();

      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body
      });

      // With no-cors we can't read the response; assume success if the request was sent
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        serviceType: '',
        preferredDate: '',
        preferredTime: '',
        additionalNotes: ''
      });
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (err) {
      setSubmitError('Failed to submit. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  }, [formData]);

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="section-shell bg-primary/10 dark:bg-primary/5"
    >
      <div className="relative">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="section-eyebrow">Book Your Appointment</div>
              <h2 id="booking-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground dark:text-foreground-dark mb-3 tracking-tight">
                Book your appointment
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground dark:text-muted-foreground-dark leading-relaxed mb-6">
                Schedule a kitchen maintenance or service call at your convenience
              </p>
              <ul className="space-y-3 text-sm text-muted-foreground dark:text-muted-foreground-dark">
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-primary shrink-0 mt-0.5" size={16} aria-hidden="true" />
                  Fast confirmation from our team
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-primary shrink-0 mt-0.5" size={16} aria-hidden="true" />
                  Flexible date and time preferences
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-primary shrink-0 mt-0.5" size={16} aria-hidden="true" />
                  Clear service options for kitchens
                </li>
              </ul>
            </div>
          </Reveal>

        <Reveal delay={120} className="lg:col-span-8">
        <div className="max-w-2xl lg:max-w-none">
          <Card className="shadow-xl dark:shadow-dark-xl bg-card dark:bg-card-dark border-border dark:border-border-dark rounded-3xl overflow-hidden">
            <CardHeader className="p-5 sm:p-6 pb-2 sm:pb-3 bg-muted/40 dark:bg-muted-dark/40 border-b border-border dark:border-border-dark">
              <CardTitle className="text-lg sm:text-xl text-foreground dark:text-foreground-dark tracking-tight">
                Service Request Form
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5 sm:p-6 pt-3">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="fullName" className="text-sm font-medium text-foreground dark:text-foreground-dark">
                      Full Name *
                    </Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your full name"
                      className="bg-input dark:bg-input-dark border-border dark:border-border-dark text-foreground dark:text-foreground-dark"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-sm font-medium text-foreground dark:text-foreground-dark">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your email"
                      className="bg-input dark:bg-input-dark border-border dark:border-border-dark text-foreground dark:text-foreground-dark"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="phone" className="text-sm font-medium text-foreground dark:text-foreground-dark">
                      Phone *
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your phone number"
                      className="bg-input dark:bg-input-dark border-border dark:border-border-dark text-foreground dark:text-foreground-dark"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="serviceType" className="text-sm font-medium text-foreground dark:text-foreground-dark">
                      Service Type *
                    </Label>
                    <select
                      id="serviceType"
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleInputChange}
                      required
                      className="flex h-12 min-h-[48px] w-full rounded-xl border border-border dark:border-border-dark bg-input dark:bg-input-dark px-3.5 py-2 text-base text-foreground dark:text-foreground-dark ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">Select a service</option>
                      {SERVICE_TYPE_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="preferredDate" className="text-sm font-medium text-foreground dark:text-foreground-dark">
                      Preferred Date *
                    </Label>
                    <Input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      value={formData.preferredDate}
                      onChange={handleInputChange}
                      required
                      className="bg-input dark:bg-input-dark border-border dark:border-border-dark text-foreground dark:text-foreground-dark"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="preferredTime" className="text-sm font-medium text-foreground dark:text-foreground-dark">
                      Preferred Time *
                    </Label>
                    <Input
                      id="preferredTime"
                      name="preferredTime"
                      type="time"
                      value={formData.preferredTime}
                      onChange={handleInputChange}
                      required
                      className="bg-input dark:bg-input-dark border-border dark:border-border-dark text-foreground dark:text-foreground-dark"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="additionalNotes" className="text-sm font-medium text-foreground dark:text-foreground-dark">
                    Additional Notes
                  </Label>
                  <Textarea
                    id="additionalNotes"
                    name="additionalNotes"
                    value={formData.additionalNotes}
                    onChange={handleInputChange}
                    placeholder="Please provide any additional details about your service needs..."
                    rows={4}
                    className="bg-input dark:bg-input-dark border-border dark:border-border-dark text-foreground dark:text-foreground-dark text-base rounded-xl min-h-[120px]"
                  />
                </div>
                
                {submitError && (
                  <p className="text-sm text-red-600 dark:text-red-400" role="alert">
                    {submitError}
                  </p>
                )}
                {isSubmitted && (
                  <div className="rounded-lg bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 p-4 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 shrink-0" />
                    <div>
                      <p className="font-medium text-green-800 dark:text-green-200">Thank you!</p>
                      <p className="text-sm text-green-700 dark:text-green-300">
                        Your service request has been successfully submitted. Our team will contact you shortly to confirm the details.
                      </p>
                    </div>
                  </div>
                )}
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 group h-12 sm:h-14 text-sm sm:text-lg"
                  disabled={isSubmitted || isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Calendar className="mr-2 animate-pulse" size={18} />
                      Submitting...
                    </>
                  ) : isSubmitted ? (
                    <>
                      <CheckCircle className={`mr-2`} size={18} />
                      Booking Confirmed!
                    </>
                  ) : (
                    <>
                      <Calendar className={`mr-2`} size={18} />
                      Submit Booking
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
        </Reveal>
        </div>
      </div>
      </div>
    </section>
  );
});

Booking.displayName = 'Booking';

export default Booking;