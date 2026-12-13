import ContactDiaryManager from '../components/ContactDiaryManager';

export default function JobSeekersDiary() {
  return (
    <ContactDiaryManager
      diaryType="job_seekers"
      tableName="job_seekers_diary"
      title="Diary 1 – Job Seekers"
      subtitle="Isolated directory for healthcare job seekers with bulk WhatsApp Business & BCC Email campaigns."
      addButtonLabel="+ Add New Job Seeker"
      nameField="full_name"
      nameLabel="Full Name"
      phoneField="whatsapp_number"
      phoneLabel="WhatsApp / Mobile Number"
      emailField="email"
      emailLabel="Email Address"
    />
  );
}
