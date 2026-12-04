import { fireEventWhenFaqOpened, type FaqItem } from "@/components/FaqSection";
import { useTranslation } from "react-i18next";

export const MissedMailerFaqContent = (): FaqItem[] => {
  const { t } = useTranslation(["missedMailer", "common"]);
  return [
    {
      title: t("faq.file_late_application.title"),
      content: (
        <>
          <p>{t("faq.file_late_application.content.deadline")}</p>
          <p>{t("faq.file_late_application.content.for_example")}</p>
          <ul>
            <li>{t("faq.file_late_application.content.doctor_letter")}</li>
            <li>{t("faq.file_late_application.content.hospital_records")}</li>
          </ul>
        </>
      ),
      expanded: false,
      id: "faq_file_late_application",
      handleToggle: () => fireEventWhenFaqOpened("faq_file_late_application"),
    },
  ];
};
