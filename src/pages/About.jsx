import React from 'react'
import styled from 'styled-components'

const AboutContainer = styled.div`
  margin-top: 80px;
  padding: 40px 0;
`

const SectionTitle = styled.h1`
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #333;
`

const AboutContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`

const AboutSection = styled.section`
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 40px;
  margin-bottom: 40px;
`

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 30px;
`

const SectionIcon = styled.div`
  width: 60px;
  height: 60px;
  background-color: #f0e6d2;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #d4af37;
  margin-right: 20px;
`

const SectionHeading = styled.h2`
  font-size: 1.8rem;
  color: #333;
  margin: 0;
`

const AboutText = styled.p`
  color: #666;
  line-height: 1.8;
  margin-bottom: 20px;
`

const MissionVision = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin: 40px 0;
`

const MissionCard = styled.div`
  background-color: #f9f9f9;
  border-radius: 8px;
  padding: 30px;
  text-align: center;
`

const MissionIcon = styled.div`
  width: 80px;
  height: 80px;
  background-color: #f0e6d2;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: #d4af37;
  margin: 0 auto 20px;
`

const MissionTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 15px;
  color: #333;
`

const MissionDescription = styled.p`
  color: #666;
  line-height: 1.6;
`

const TeamSection = styled.section`
  background-color: #f9f9f9;
  border-radius: 8px;
  padding: 40px;
  margin-bottom: 40px;
`

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
  margin-top: 30px;
`

const TeamMember = styled.div`
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`

const MemberImage = styled.div`
  height: 150px;
  background-image: url(${props => props.image});
  background-size: cover;
  background-position: center;
`

const MemberInfo = styled.div`
  padding: 20px;
`

const MemberName = styled.h4`
  font-size: 1.1rem;
  margin-bottom: 5px;
  color: #333;
`

const MemberRole = styled.p`
  font-size: 0.9rem;
  color: #999;
  margin-bottom: 10px;
`

const MemberBio = styled.p`
  font-size: 0.8rem;
  color: #666;
  line-height: 1.5;
`

const ContactSection = styled.section`
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 40px;
`

const ContactInfo = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-top: 30px;
`

const ContactCard = styled.div`
  display: flex;
  align-items: flex-start;
`

const ContactIcon = styled.div`
  width: 50px;
  height: 50px;
  background-color: #f0e6d2;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  color: #d4af37;
  margin-right: 20px;
  flex-shrink: 0;
`

const ContactDetails = styled.div`
  h4 {
    font-size: 1.1rem;
    margin-bottom: 10px;
    color: #333;
  }
  
  p {
    color: #666;
    line-height: 1.5;
  }
`

const About = () => {
  return (
    <AboutContainer>
      <SectionTitle>关于我们</SectionTitle>
      <AboutContent>
        <AboutSection>
          <SectionHeader>
            <SectionIcon>🏛️</SectionIcon>
            <SectionHeading>平台介绍</SectionHeading>
          </SectionHeader>
          <AboutText>
            数字水陆庵文化遗产平台致力于通过现代数字化技术，保护、研究和展示陕西蓝田水陆庵这一被誉为“中国第二敦煌”的文化瑰宝。我们的目标是让更多人能够欣赏和了解水陆庵壁塑艺术的独特魅力，促进这一明代艺术遗产的传承与活化。
          </AboutText>
          <AboutText>
            水陆庵现存3700余尊彩色泥塑（含壁塑、悬塑），布局层次分明，内容融合佛、道、儒三教人物及神话传说，细节刻画精湛。1996年被国务院列入第四批全国重点文物保护单位。
          </AboutText>
          <AboutText>
            数字水陆庵平台利用先进的数字技术，对壁画、壁塑等文化遗产进行高精度数字化采集和重建，打造了一个沉浸式的在线展示平台，让用户可以随时随地欣赏水陆庵艺术的精华。
          </AboutText>
        </AboutSection>

        <MissionVision>
          <MissionCard>
            <MissionIcon>🎯</MissionIcon>
            <MissionTitle>我们的使命</MissionTitle>
            <MissionDescription>
              通过数字化技术，保护和传承水陆庵文化遗产，让更多人了解和欣赏水陆庵艺术的魅力，促进文化交流与共享。
            </MissionDescription>
          </MissionCard>
          <MissionCard>
            <MissionIcon>🌟</MissionIcon>
            <MissionTitle>我们的愿景</MissionTitle>
            <MissionDescription>
              成为全球领先的水陆庵文化数字展示平台，打造一个永不落幕的数字水陆庵，为人类文明的传承与发展做出贡献。
            </MissionDescription>
          </MissionCard>
          <MissionCard>
            <MissionIcon>🔍</MissionIcon>
            <MissionTitle>我们的目标</MissionTitle>
            <MissionDescription>
              利用先进技术，实现水陆庵文化遗产的全面数字化保护，提供高质量的在线展示和教育资源，促进对于水陆庵的研究与传播。
            </MissionDescription>
          </MissionCard>
        </MissionVision>

        

        <ContactSection>
          <SectionHeader>
            <SectionIcon>📞</SectionIcon>
            <SectionHeading>联系我们</SectionHeading>
          </SectionHeader>
          <ContactInfo>
            <ContactCard>
              <ContactIcon>📍</ContactIcon>
              <ContactDetails>
                <h4>地址</h4>
                <p>蓝水文旅先锋队</p>
              </ContactDetails>
            </ContactCard>
            <ContactCard>
              <ContactIcon>📧</ContactIcon>
              <ContactDetails>
                <h4>邮箱</h4>
                <p>@lanshuiwenlv.com</p>
              
              </ContactDetails>
            </ContactCard>
            <ContactCard>
              <ContactIcon>📱</ContactIcon>
              <ContactDetails>
                <h4>电话</h4>
                <p>0937-8888888</p>
                <p>000-8888889</p>
              </ContactDetails>
            </ContactCard>
            <ContactCard>
              <ContactIcon>🕒</ContactIcon>
              <ContactDetails>
                <h4>工作时间</h4>
                <p>周一至周五：9:00 - 17:00</p>
                <p>周六至周日：10:00 - 16:00</p>
              </ContactDetails>
            </ContactCard>
          </ContactInfo>
        </ContactSection>
      </AboutContent>
    </AboutContainer>
  )
}

export default About