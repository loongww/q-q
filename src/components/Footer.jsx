import React from 'react'
import styled from 'styled-components'
import { Link } from 'react-router-dom'

const FooterContainer = styled.footer`
  background-color: #333;
  color: #fff;
  padding: 40px 0 20px;
  margin-top: 50px;
`

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 30px;
`

const FooterSection = styled.div`
  h3 {
    color: #d4af37;
    font-size: 1.2rem;
    margin-bottom: 20px;
  }
  
  p {
    color: #ccc;
    font-size: 0.9rem;
    line-height: 1.6;
  }
`

const FooterLinks = styled.ul`
  list-style: none;
  
  li {
    margin-bottom: 10px;
  }
  
  a {
    color: #ccc;
    text-decoration: none;
    font-size: 0.9rem;
    transition: color 0.3s ease;
    
    &:hover {
      color: #d4af37;
    }
  }
`

const FooterBottom = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  border-top: 1px solid #444;
  padding-top: 20px;
  text-align: center;
  color: #999;
  font-size: 0.8rem;
`

const SocialLinks = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 15px;
  
  a {
    color: #ccc;
    font-size: 1.2rem;
    transition: color 0.3s ease;
    
    &:hover {
      color: #d4af37;
    }
  }
`

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <h3>数字水陆庵</h3>
          <p>数字水陆庵是一个致力于保护、研究和展示水陆庵文化遗产的数字化平台，通过现代科技手段，让更多人了解和欣赏水陆庵的艺术魅力。</p>
          <SocialLinks>
            <a href="https://mp.weixin.qq.com/s/iYQ8YKUzhApk7DEJLxsKPA">微信公众号</a>
          
          </SocialLinks>
        </FooterSection>
        <FooterSection>
          <h3>快速链接</h3>
          <FooterLinks>
            <li><Link to="/">首页</Link></li>
            <li><Link to="/collection">藏品欣赏</Link></li>
            <li><Link to="/cave3d">3D虚拟全景</Link></li>
            <li><Link to="/culture">文化研究</Link></li>
            <li><Link to="/about">关于我们</Link></li>
          </FooterLinks>
        </FooterSection>
        <FooterSection>
          <h3>联系我们</h3>
          <p>地址：蓝水文旅先锋队</p>
          <p>电话：8888888</p>
          <p>邮箱：@.lanshuiwenlvxianfengdui.com</p>
        </FooterSection>
        <FooterSection>
          <h3>订阅资讯</h3>
          <p>订阅我们的资讯，获取最新的水陆庵文化动态和活动信息。</p>
          <div style={{ marginTop: '15px' }}>
            <input 
              type="email" 
              placeholder="请输入您的邮箱" 
              style={{
                padding: '8px 12px',
                width: '100%',
                borderRadius: '4px',
                border: 'none',
                marginBottom: '10px'
              }}
            />
            <button 
              className="btn"
              style={{ width: '100%' }}
            >
              订阅
            </button>
          </div>
        </FooterSection>
      </FooterContent>
      <FooterBottom>
        <p>&copy; {new Date().getFullYear()} 蓝水文旅先锋队. 版权所有.</p>
      </FooterBottom>
    </FooterContainer>
  )
}

export default Footer