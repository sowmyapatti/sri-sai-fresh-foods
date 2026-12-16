import { useState, type FormEvent } from 'react';
import { adminStorage, type BrandContentState } from '../../utils/adminStorage';
import { storeApi } from '../../services/api';
import { Input } from '../common/Input';
import { Button } from '../common/Button';

export type ContentTab =
  | 'about'
  | 'banner'
  | 'contact'
  | 'hours'
  | 'address'
  | 'whatsapp'
  | 'social'
  | 'profile';

export function AdminContentSettings({ activeTab }: { activeTab: ContentTab }) {
  const [content, setContent] = useState<BrandContentState>(() => adminStorage.getContent());
  const [savedMsg, setSavedMsg] = useState('');

  const updateField = (field: keyof BrandContentState, value: string) => {
    setContent((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    adminStorage.saveContent(content);
    try {
      await storeApi.update(content);
      setSavedMsg('Saved to PostgreSQL!');
    } catch {
      setSavedMsg('Saved locally (start backend to sync with PostgreSQL).');
    }
    setTimeout(() => setSavedMsg(''), 3000);
  };

  return (
    <form onSubmit={handleSave} className="rounded-2xl bg-white p-6 border border-brown/10 shadow-sm space-y-5 max-w-2xl">
      {activeTab === 'banner' && (
        <>
          <h2 className="font-display text-2xl font-bold text-brown">Homepage Banner Management</h2>
          <Input label="Hero Headline" value={content.heroHeadline} onChange={(e) => updateField('heroHeadline', e.target.value)} />
          <div>
            <label className="block text-sm font-medium text-brown mb-1">Supporting Text</label>
            <textarea rows={3} value={content.heroSubtitle} onChange={(e) => updateField('heroSubtitle', e.target.value)} className="w-full rounded-xl border border-brown/20 p-3 text-sm text-brown" />
          </div>
          <Input label="Hero Image URL" value={content.heroImage} onChange={(e) => updateField('heroImage', e.target.value)} />
        </>
      )}

      {activeTab === 'about' && (
        <>
          <h2 className="font-display text-2xl font-bold text-brown">About Us Content</h2>
          <div>
            <label className="block text-sm font-medium text-brown mb-1">Brand Story</label>
            <textarea rows={4} value={content.aboutStory} onChange={(e) => updateField('aboutStory', e.target.value)} className="w-full rounded-xl border border-brown/20 p-3 text-sm text-brown" />
          </div>
          <div>
            <label className="block text-sm font-medium text-brown mb-1">Our Mission</label>
            <textarea rows={3} value={content.aboutMission} onChange={(e) => updateField('aboutMission', e.target.value)} className="w-full rounded-xl border border-brown/20 p-3 text-sm text-brown" />
          </div>
        </>
      )}

      {activeTab === 'contact' && (
        <>
          <h2 className="font-display text-2xl font-bold text-brown">Contact Information</h2>
          <Input label="Display Phone Number" value={content.phoneDisplay} onChange={(e) => updateField('phoneDisplay', e.target.value)} />
        </>
      )}

      {activeTab === 'hours' && (
        <>
          <h2 className="font-display text-2xl font-bold text-brown">Business Hours</h2>
          <Input label="Monday – Saturday" value={content.weekdayHours} onChange={(e) => updateField('weekdayHours', e.target.value)} />
          <Input label="Sunday" value={content.sundayHours} onChange={(e) => updateField('sundayHours', e.target.value)} />
        </>
      )}

      {activeTab === 'address' && (
        <>
          <h2 className="font-display text-2xl font-bold text-brown">Shop Address</h2>
          <Input label="Address Line 1" value={content.addressLine1} onChange={(e) => updateField('addressLine1', e.target.value)} />
          <Input label="Address Line 2" value={content.addressLine2} onChange={(e) => updateField('addressLine2', e.target.value)} />
          <Input label="Google Maps URL" value={content.googleMapsUrl} onChange={(e) => updateField('googleMapsUrl', e.target.value)} />
        </>
      )}

      {activeTab === 'whatsapp' && (
        <>
          <h2 className="font-display text-2xl font-bold text-brown">WhatsApp Number</h2>
          <Input label="WhatsApp Number (with country code, no +)" value={content.whatsappNumber} onChange={(e) => updateField('whatsappNumber', e.target.value)} />
          <div>
            <label className="block text-sm font-medium text-brown mb-1">Default Enquiry Message</label>
            <textarea rows={2} value={content.whatsappMessage} onChange={(e) => updateField('whatsappMessage', e.target.value)} className="w-full rounded-xl border border-brown/20 p-3 text-sm text-brown" />
          </div>
        </>
      )}

      {activeTab === 'social' && (
        <>
          <h2 className="font-display text-2xl font-bold text-brown">Social Media Links</h2>
          <Input label="Instagram URL" value={content.instagram} onChange={(e) => updateField('instagram', e.target.value)} />
          <Input label="Facebook URL" value={content.facebook} onChange={(e) => updateField('facebook', e.target.value)} />
          <Input label="YouTube URL" value={content.youtube} onChange={(e) => updateField('youtube', e.target.value)} />
        </>
      )}

      {activeTab === 'profile' && (
        <>
          <h2 className="font-display text-2xl font-bold text-brown">Admin Profile</h2>
          <Input label="Admin Name" value={content.adminName} onChange={(e) => updateField('adminName', e.target.value)} />
          <Input label="Admin Email" type="email" value={content.adminEmail} onChange={(e) => updateField('adminEmail', e.target.value)} />
        </>
      )}

      <div className="flex items-center gap-4 pt-2">
        <Button type="submit" variant="primary">Save Changes</Button>
        {savedMsg && <span className="text-sm font-semibold text-green">{savedMsg}</span>}
      </div>
    </form>
  );
}
