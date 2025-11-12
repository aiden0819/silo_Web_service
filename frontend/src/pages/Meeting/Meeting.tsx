// src/pages/Meeting/Meeting.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import ContactCard from "./ContactCard";
import AddContactSection from "./AddContactSection";

interface Contact {
  id: string;
  name: string;
  role: "보호자" | "재활사";
  isOnline: boolean;
}

export default function Meeting() {
  const navigate = useNavigate();

  // 임시 데이터 - 실제로는 API에서 가져올 데이터
  const [contacts] = useState<Contact[]>([
    {
      id: "1",
      name: "김보호",
      role: "보호자",
      isOnline: true,
    },
    {
      id: "2",
      name: "박재활",
      role: "재활사",
      isOnline: false,
    },
  ]);

  const handleCall = (contact: Contact) => {
    if (contact.isOnline) {
      navigate("/meeting/call", {
        state: {
          contact: {
            id: contact.id,
            name: contact.name,
            role: contact.role,
          },
        },
      });
    }
  };

  const handleAddContact = () => {
    navigate("/connect");
  };

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-[1400px] mx-auto">
        <PageHeader
          title="같이하기"
          description="화상통화를 통해 멀리 떨어진 보호자, 재활사와 원격 언어치료를 진행할 수 있습니다."
        />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
          {/* 연락처 카드 영역 */}
          {contacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onCall={handleCall}
            />
          ))}

          {/* 연락처 추가 영역 */}
          <AddContactSection onAddContact={handleAddContact} />
        </div>
      </div>
    </div>
  );
}
