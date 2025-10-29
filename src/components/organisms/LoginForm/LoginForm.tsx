import React, { useState } from 'react';
import { FormField } from '@molecules/FormField';
import { Button } from '@atoms/Button';
import { Text } from '@atoms/Text';
import { Card, CardHeader, CardBody, CardFooter } from '@molecules/Card';
import './LoginForm.scss';

export interface LoginFormProps {
  onSubmit?: (data: { email: string; password: string }) => void;
  isLoading?: boolean;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, isLoading = false }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate() && onSubmit) {
      onSubmit({ email, password });
    }
  };

  return (
    <Card className="vna-login-form" shadow="md" padding="lg">
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <Text size="xl" weight="bold" align="center">
            Welcome Back
          </Text>
          <Text size="sm" color="gray" align="center" className="vna-login-form__subtitle">
            Please enter your credentials to continue
          </Text>
        </CardHeader>

        <CardBody>
          <div className="vna-login-form__fields">
            <FormField
              label="Email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              required
              fullWidth
            />

            <FormField
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              required
              fullWidth
            />
          </div>
        </CardBody>

        <CardFooter>
          <Button type="submit" fullWidth isLoading={isLoading}>
            Sign In
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};
