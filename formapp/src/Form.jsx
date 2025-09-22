import React from 'react'
import { useForm } from 'react-hook-form';

export default function Form() {
    const { register, handleSubmit } = useForm();

    const onSubmit =(data) =>{
        console.log(data);
        
        if (!data.email.inludes('@')) {
            alert("Email must contain '@'");
        }else{
            alert("Form submitted successfully!");
        }
        };
    
  return (
    <div>
      <Form onSubmit={handleSubmit(onsubmit)}>
        <label>Name:</label>
        <input {...register("name")} type='text' placeholder='Enter Name' /> <br/><br/>
         
         <label>Email</label>
         <input {...register("email")} type='email' placeholder='Enter email' /> <br/><br/>
         <button type='submit'>Save</button>
      </Form>
    </div>
  );

}
