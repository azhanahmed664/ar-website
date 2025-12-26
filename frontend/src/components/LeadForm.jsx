import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { toast } from 'sonner';
import { submitLead } from '../mock';

export const LeadForm = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    companyName: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.companyName) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await submitLead(formData);
      if (result.success) {
        toast.success('Thanks for your interest! We\'ll be in touch soon.');
        setFormData({
          name: '',
          email: '',
          companyName: '',
          phone: '',
          message: ''
        });
        onClose();
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-[rgb(26,28,30)] border-[rgb(63,63,63)] text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold text-white">Book a Free Demo</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-[rgb(218,218,218)]">
              Name <span className="text-[rgb(218,255,1)]">*</span>
            </Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="bg-[rgb(38,40,42)] border-[rgb(63,63,63)] text-white focus:border-[rgb(218,255,1)]"
              placeholder="John Doe"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-[rgb(218,218,218)]">
              Email <span className="text-[rgb(218,255,1)]">*</span>
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="bg-[rgb(38,40,42)] border-[rgb(63,63,63)] text-white focus:border-[rgb(218,255,1)]"
              placeholder="john@restaurant.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="companyName" className="text-[rgb(218,218,218)]">
              Restaurant/Company Name <span className="text-[rgb(218,255,1)]">*</span>
            </Label>
            <Input
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              required
              className="bg-[rgb(38,40,42)] border-[rgb(63,63,63)] text-white focus:border-[rgb(218,255,1)]"
              placeholder="The Golden Fork"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-[rgb(218,218,218)]">
              Phone (Optional)
            </Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              className="bg-[rgb(38,40,42)] border-[rgb(63,63,63)] text-white focus:border-[rgb(218,255,1)]"
              placeholder="+1 234 567 8900"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-[rgb(218,218,218)]">
              Message (Optional)
            </Label>
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="bg-[rgb(38,40,42)] border-[rgb(63,63,63)] text-white focus:border-[rgb(218,255,1)] min-h-[100px]"
              placeholder="Tell us about your restaurant..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="flex-1 bg-transparent border-2 border-[rgb(63,63,63)] text-white hover:border-[rgb(218,255,1)] hover:text-[rgb(218,255,1)] hover:bg-[rgba(218,255,1,0.1)]"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-[rgb(218,255,1)] text-[rgb(17,17,19)] hover:bg-[rgb(166,190,21)] font-semibold"
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
