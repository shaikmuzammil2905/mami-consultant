import ContactDiaryManager from '../components/ContactDiaryManager';

export default function HospitalsDiary() {
  return (
    <ContactDiaryManager
      diaryType="hospitals"
      tableName="hospitals_diary"
      title="Diary 2 – Hospitals & Clinics"
      subtitle="Isolated directory for hospital & clinic HR contacts with bulk WhatsApp Business & BCC Email campaigns."
      addButtonLabel="+ Add New Hospital"
      nameField="hospital_name"
      nameLabel="Hospital / Clinic Name"
      phoneField="whatsapp_number"
      phoneLabel="WhatsApp Number"
      emailField="hr_email"
      emailLabel="HR Email Address"
    />
  );
}
