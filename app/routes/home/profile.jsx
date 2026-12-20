import config from '~/config.json';
import profileImg from '~/assets/aboutme.webp';
import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Image } from '~/components/image';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { Fragment, useState } from 'react';
import katakana from './katakana.svg';
import styles from './profile.module.css';

const ProfileText = ({ visible, titleId }) => (
  <Fragment>
    <Heading className={styles.title} data-visible={visible} level={3} id={titleId}>
      <DecoderText text="Hi there" start={visible} delay={500} />
    </Heading>
    <Text className={styles.mobileBio} data-visible={visible} size="l" as="p">
      I’m <strong>Abhiram Rangoon</strong>, a Junior Software Engineer at Villagkart.
      I build ERP tools for inventory and sales, and AI search tools that show
      where each answer comes from.
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      I’m <strong>Abhiram Rangoon</strong>, a Junior Software Engineer at Villagkart.
      I build enterprise resource planning (ERP) software that helps teams track
      inventory, manage access and monitor sales.
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      I built Document chat so readers can check where an AI answer comes from.
      It uses retrieval-augmented generation to answer questions about uploaded
      documents and cite the relevant passages.
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      I use <strong>Python, PyTorch, LangChain and vector databases</strong> for
      machine learning and search. I build <strong>Node.js</strong> microservices and <strong>React</strong> interfaces.
    </Text>
  </Fragment>
);

export const Profile = ({ id, visible, sectionRef }) => {
  const [focused, setFocused] = useState(false);
  const titleId = `${id}-title`;

  return (
    <Section
      className={styles.profile}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={visible || focused} timeout={0}>
        {({ visible, nodeRef }) => (
          <div className={styles.content} ref={nodeRef}>
            <div className={styles.column}>
              <div className={styles.tag} aria-hidden>
                <Divider
                  notchWidth="64px"
                  notchHeight="8px"
                  collapsed={!visible}
                  collapseDelay={1000}
                />
                <div className={styles.tagText} data-visible={visible}>
                  About me
                </div>
              </div>
              <ProfileText visible={visible} titleId={titleId} />
              <div className={styles.button} data-visible={visible}>
                <Button
                  secondary
                  href="/contact"
                  icon="send"
                >
                  Send me a message
                </Button>
                <Button
                  secondary
                  href={`https://github.com/${config.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  icon="arrow-right"
                >
                  GitHub
                </Button>
              </div>
            </div>
            <div className={styles.column}>
              <div className={styles.image}>
                <Image
                  reveal
                  delay={100}
                  placeholder={profileImg}
                  src={profileImg}
                  width={1013}
                  height={1280}
                  alt="Abhiram Rangoon - AI & Software Engineer"
                />
                <svg className={styles.svg} data-visible={visible} viewBox="0 0 136 766">
                  <use href={`${katakana}#katakana-profile`} />
                </svg>
              </div>
            </div>
          </div>
        )}
      </Transition>
    </Section>
  );
};
