import React from 'react'
import styled from 'styled-components'

const Main = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`

const Sign = styled.div`
  width: 50%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  
  @media (max-width: 768px) {
    width: 100%;
    height: auto;
    padding: 1rem;
  }
`

const Info = styled.div`
  max-width: 708px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  padding: 1rem;
`

const Image = styled.div`
  max-width: 400px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`

const Logo = styled.div`
  height: 100px;
  width: 100px;
  
  img {
    width: 100%;
    height: auto;
  }
`

const Welcome = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const Heading = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  
  h1 {
    font-weight: 700;
    font-size: 2rem;
    line-height: 1.2;
    color: #182230;
    margin: 0;
    
    @media (max-width: 480px) {
      font-size: 1.5rem;
    }
  }
  
  .img {
    height: 44px;
    width: 44px;
    
    @media (max-width: 480px) {
      height: 36px;
      width: 36px;
    }
  }
`

const Paragraph = styled.p`
  font-weight: 400;
  font-size: 1rem;
  line-height: 1.5;
  text-align: center;
  color: #182230;
  margin: 0;
  
  @media (max-width: 480px) {
    font-size: 0.875rem;
  }
`

const Details = styled.div`
  max-width: 400px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 24px;
`

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  
  label {
    font-weight: 500;
    font-size: 0.875rem;
    color: #182230;
  }
`

const Input = styled.input`
  padding: 12px 14px;
  border: 1px solid #D0D5DD;
  border-radius: 8px;
  font-size: 14px;
  color: #98a2b3;
  width: 100%;
`

const CheckboxGroup = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  
  input {
    height: 16px;
    width: 16px;
    color: #667085;
  }
  
  @media (max-width: 480px) {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
`

const Button = styled.button`
  padding: 10px 18px;
  background: #ff9700;
  color: black;
  border: none;
  border-radius: 40px;
  font-weight: 600;
  font-size: 1rem;
  line-height: 1.5;
  cursor: pointer;
  width: 100%;
`

const Divider = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  color: #6B7280;
  width: 100%;
  
  hr {
    flex-grow: 1;
    border: 1px solid #E5E7EB;
  }
`

const GoogleButton = styled.button`
  padding: 10px 18px;
  border: 1px solid black;
  border-radius: 40px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-weight: 600;
  font-size: 1rem;
  line-height: 1.5;
  color: black;
  cursor: pointer;
  width: 100%;
  
  img {
    width: 20px;
    height: 20px;
  }
`

const SignupLink = styled.div`
  text-align: center;
  font-size: 1rem;
  line-height: 1.5;
  font-weight: 400;
  color: #475467;
  
  a {
    color: #1a237e;
    text-decoration: none;
    font-weight: 600;
  }
  
  @media (max-width: 480px) {
    font-size: 0.875rem;
  }
`

const Imagetwo = styled.div`
  width: 50%;
  min-height: 100vh;
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  @media (max-width: 768px) {
    width: 100%;
    height: auto;
    padding: 1rem;
  }
`


const Mobile = styled.div`
  max-width: 708px;
  width: 100%;
  height: 100%;
  background-color: #ffe0b2;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden; /* Ensures image doesn't overflow container */
  
  img {
    margin-left: 60px;
    width: auto; /* Maintain original image width */
    height: auto; /* Maintain original image height */
    max-width: 100%; /* Prevent image overflow */
    max-height: 100%; /* Prevent image overflow */
    object-fit: contain; /* Maintain aspect ratio */
  }

  @media (max-width: 768px) {
    height: 500px;
    img {
      max-width: 80%; /* Adjust as needed for smaller screens */
    }
  }

`

const Signup = () => {
  return (
    <Main>
      <Sign>
        <Info>
          <Image>
            <Logo>
              <img src="/images/logothree.png" alt="logo" />
            </Logo>
            <Welcome>
              <Heading>
                <img className='img' src="/images/hand.png" alt="welcome" />
                <h1>Welcome Back!</h1>
              </Heading>
              <Paragraph>
                Access your account to explore jobs, services, and connect with skilled professionals.
              </Paragraph>
            </Welcome>
          </Image>

          <Details>
            <FormGroup>
              <label>Email Address</label>
              <Input type="email" placeholder="Enter your email address" />
            </FormGroup>

            <FormGroup>
              <label>Password</label>
              <Input type="password" placeholder="Enter your password" />
            </FormGroup>

            <CheckboxGroup>
              <label>
                <input type="checkbox" /> Remember me
              </label>
              <a href="#forgot" style={{ color: '#1a237e', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>Forgot password?</a>
            </CheckboxGroup>

            <Button>Sign in</Button>

            <Divider>
              <hr /> or <hr />
            </Divider>

            <GoogleButton>
              <img src="/images/google.png" alt="google" />
              Sign in with Google
            </GoogleButton>

            <SignupLink>
              Don’t have an account? <a href="#signup">Sign up</a>
            </SignupLink>
          </Details>
        </Info>
      </Sign>
      <Imagetwo>
        <Mobile>
          <img src="/images/mobile.png" alt="mobile interface" />
        </Mobile>
      </Imagetwo>
    </Main>
  )
}

export default Signup;