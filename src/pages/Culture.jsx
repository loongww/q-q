import React from 'react'
import styled from 'styled-components'

const CultureContainer = styled.div`
  margin-top: 80px;
  padding: 40px 0;
`

const SectionTitle = styled.h1`
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #333;
`

const CultureGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto 40px;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 30px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const MainContent = styled.div``

const Article = styled.div`
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  margin-bottom: 30px;
`

const ArticleHeader = styled.div`
  padding: 20px;
  border-bottom: 1px solid #eee;
`

const ArticleTitle = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 10px;
  color: #333;
`

const ArticleMeta = styled.div`
  display: flex;
  gap: 20px;
  font-size: 0.9rem;
  color: #999;
`

const ArticleContent = styled.div`
  padding: 20px;
  line-height: 1.6;
  color: #333;
`

const ArticleImage = styled.div`
  width: 100%;
  height: 900px;
  background-image: url(${props => props.image});
  background-size: cover;
  background-position: center;
  margin-bottom: 20px;
  
  @media (max-width: 768px) {
    height: 750px;
  }
  
  @media (max-width: 480px) {
    height: 600px;
  }
`

const ArticleText = styled.p`
  margin-bottom: 15px;
`

const ArticleFooter = styled.div`
  padding: 0 20px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

const ArticleButton = styled.button`
  padding: 8px 20px;
  background-color: #d4af37;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #c09a26;
  }
`

const ArticleStats = styled.div`
  display: flex;
  gap: 20px;
  font-size: 0.9rem;
  color: #999;
`

const Sidebar = styled.div``

const SidebarSection = styled.div`
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin-bottom: 30px;
`

const SidebarTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 20px;
  color: #333;
  border-bottom: 2px solid #d4af37;
  padding-bottom: 10px;
`

const ResearchTopics = styled.ul`
  list-style: none;
`

const ResearchTopic = styled.li`
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
  
  &:last-child {
    border-bottom: none;
    margin-bottom: 0;
    padding-bottom: 0;
  }
`

const TopicTitle = styled.h4`
  font-size: 1rem;
  margin-bottom: 5px;
  color: #333;
`

const TopicDescription = styled.p`
  font-size: 0.8rem;
  color: #666;
  line-height: 1.4;
`

const RelatedLinks = styled.ul`
  list-style: none;
`

const RelatedLink = styled.li`
  margin-bottom: 10px;
  
  a {
    color: #333;
    text-decoration: none;
    transition: color 0.3s ease;
    font-size: 0.9rem;
    
    &:hover {
      color: #d4af37;
    }
  }
`

const Culture = () => {
  const articles = [
    {
      id: 1,
      title: '水陆庵的艺术价值与历史意义',
      image: '/image/663.jpg',
      content: `
         水陆庵始建于隋开皇年间（581-591年），原为悟真寺水陆殿，唐代尉迟敬德监修扩建。
       明嘉靖四十二年至隆庆元年（1563-1567年），秦藩王朱怀埢奉为家庙，历时五年重修壁塑，奠定现存艺术格局,殿内儒释道共塑一堂，如卢舍那佛华盖上的孔子、释迦牟尼、老子并列像，体现明代文化融合思潮。
 净土宗祖庭：唐代净土宗二祖善导曾住锡悟真寺著经弘法，奠定其佛教地位。 现存3700余尊彩塑，为中国保存最完整、密度最大的泥质壁塑群，融合悬雕、圆雕、浮雕、镂刻等技法。
 题材多元：涵盖佛传故事（释迦八相）、五百罗汉渡海、二十四诸天、儒道人物及民俗场景。
艺术特色：塑像表情动态逼真，衣纹飘逸，色彩历经400余年未重修（单层彩工艺）。
诸圣水陆殿布局依密教“曼荼罗”图式，结合华严思想与净土信仰，形成“密严净土”体系。
 连环画式叙事：南北山墙以连环壁塑演绎释迦牟尼生平，下层为二十四诸天，中层罗汉渡海，上层佛传故事。
 `
    },
    {
      id: 2,
      title: '壁塑艺术',
      image: '/public/image/90.jpg',
      content: `
       现存明代壁塑3700余尊，以悬雕、圆雕、浮雕、镂刻等技法融合，密度居全国泥塑文物之首，被誉为“壁塑瑰宝”“中国第二敦煌”。
题材涵盖佛传故事（释迦八相、五百罗汉渡海）、儒道文化（孔子、老子像）、建筑园林等，体现三教合一思想。
2. 独特文化符号
三大奇观：庵无尼姑、男性胡须观音、三教共聚一堂，反映明代宗教文化融合特征。
 密教艺术影响：空间布局疑似借鉴密教“曼荼罗”图式，如“千人听经图”对应密宗坛城结构"三大士"：观音菩萨居中端坐于龙台之上，善财、龙女肋侍左右，骑狮的文殊、骑象的普贤分列两边。三菩萨均头戴高耸至顶的华冠，嘴角两边挂有蝌蚪式的小胡子，这种宋元以后极其罕见的男相菩萨形象也体现在殿中其他如地藏菩萨、药王菩萨等佛像身上，成为水陆庵彩塑的一大特色 。

密宗本尊：左右两山墙壁之上，分别塑有密宗两大本尊"孔雀明王"和"千手观音"。千手观音像后壁塑造的是妙善公主剜眼割手为父治病的佛经故事 。

      `
    }
  ]

  const researchTopics = [
    {
      id: 1,
      title: '水陆庵彩塑的艺术风格演变',
      description: '探讨水陆庵彩塑在造型范式、色彩语言、题材表达等维度的风格特征'
    },
    {
      id: 2,
      title: '水陆庵泥质彩塑的制作工艺解析',
      description: '分析水陆庵泥质彩塑的材料体系（黏土选料、纤维辅料配比等）、塑形工序（骨架搭建、分层泥塑技法）'
    },
    {
      id: 3,
      title: '水陆庵彩塑的宗教文化映射研究',
      description: '研究水陆庵彩塑题材'
    },
    {
      id: 4,
      title: '水陆庵彩塑的保护与活态传承',
      description: '探讨水陆庵彩塑面临的劣化挑战，分析保护技术路径'
    }
  ]

  const relatedLinks = [
    { name: '蓝田县人民政府文旅板块', url: 'https://www.wangshangshaanxi.com/dxqsydwz/ltxwlj/index.html' },
    { name: '水陆庵旅游攻略', url: 'https://gs.ctrip.com/html5/you/sight/lantian2755/145190684.html' },
    { name: '西安新闻网报道水陆庵', url: 'http://news.cnwest.com/bwyc/a/2025/06/02/23128055.html' },
    { name: '国家文物局', url: 'https://baike.baidu.com/item/%E6%B0%B4%E9%99%86%E5%BA%B5/1672159' },
    { name: '0TA平台', url: 'https://www.bilibili.com/video/BV1pf4GeKEQx/' }
  ]

  return (
    <CultureContainer>
      <SectionTitle>文化研究</SectionTitle>
      <CultureGrid>
        <MainContent>
          {articles.map(article => (
            <Article key={article.id}>
              <ArticleHeader>
                <ArticleTitle>{article.title}</ArticleTitle>
                <ArticleMeta>
                  <span>{article.author}</span>
                  <span>{article.date}</span>
                </ArticleMeta>
              </ArticleHeader>
              <ArticleContent>
                <ArticleImage image={article.image} />
                <ArticleText>{article.content}</ArticleText>
              </ArticleContent>
              <ArticleFooter>
       
                <ArticleStats>
                  <span>{article.views}</span>
                  <span>{article.likes}</span>
                </ArticleStats>
              </ArticleFooter>
            </Article>
          ))}
        </MainContent>
        <Sidebar>
          <SidebarSection>
            <SidebarTitle>研究主题</SidebarTitle>
            <ResearchTopics>
              {researchTopics.map(topic => (
                <ResearchTopic key={topic.id}>
                  <TopicTitle>{topic.title}</TopicTitle>
                  <TopicDescription>{topic.description}</TopicDescription>
                </ResearchTopic>
              ))}
            </ResearchTopics>
          </SidebarSection>
          <SidebarSection>
            <SidebarTitle>相关链接</SidebarTitle>
            <RelatedLinks>
              {relatedLinks.map((link, index) => (
                <RelatedLink key={index}>
                  <a href={link.url}>{link.name}</a>
                </RelatedLink>
              ))}
            </RelatedLinks>
          </SidebarSection>
        </Sidebar>
      </CultureGrid>
    </CultureContainer>
  )
}

export default Culture