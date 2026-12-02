import React from 'react';
import { Phone } from 'lucide-react';

const address = 'г. Томск, пр. Фрунзе, 119/5, стр. 12';
const mapCard = 'https://yandex.ru/maps/org/masterskaya_tvortsa/243541326605/';
const socialLinks = [
  ['ВКонтакте', 'https://vk.ru/m_tvortsa'],
  ['Telegram', 'https://t.me/tomsktvorec'],
];

export const contactLinks = [
  ...socialLinks,
  ['2ГИС', 'https://2gis.ru/tomsk/firm/70000001113378990'],
  ['Яндекс Карты', mapCard],
];

export default function Contacts() {
  return (
    <section className="framing-section contacts-section section-pad" id="contacts" aria-labelledby="contacts-title">
      <div className="section-heading">
        <h2 id="contacts-title">Контакты</h2>
      </div>
      <div className="order-section-columns">
        <div className="order-copy">
          <p><strong>Будем рады видеть вас в нашей мастерской!</strong></p>
          <p>Приглашаем вас познакомиться с разнообразием материалов, обсудить ваши идеи и вместе найти гармоничное решение.</p>
          <p>С удовольствием ответим на ваши вопросы и поможем воплотить задуманное.</p>
          <address className="contacts-address">
            <strong>Багетная мастерская «Мастерская Творца»</strong>
            <span>{address}</span>
            <span>Территория Кулагинского рынка · 1-й этаж</span>
            <span>Вторник — суббота: 11:00–14:00</span>
            <a className="contacts-phone" href="tel:+73822203300"><Phone size={18} aria-hidden="true"/> +7 (3822) 203-300</a>
          </address>
          <ul className="contacts-links">
            {socialLinks.map(([label, url]) => (
              <li key={label}><a href={url} target="_blank" rel="noreferrer">{label}</a></li>
            ))}
          </ul>
        </div>
        <div className="contacts-directions">
          <h3>Как нас найти</h3>
          <p>На территории Кулагинского рынка найдите строение 12. Мастерская на первом этаже. Есть парковка.</p>
          <div className="contacts-map-frame">
            <iframe
              className="contacts-map"
              title="Мастерская Творца на Яндекс Картах"
              src="https://yandex.ru/map-widget/v1/?oid=243541326605&amp;ol=biz&amp;ll=85.004682%2C56.473679&amp;z=17"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
